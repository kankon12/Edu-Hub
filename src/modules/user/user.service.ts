import { Category, Role } from "../../../generated/prisma";
import { auth } from "../../lib/auth";
import prisma from "../../lib/prisma";
import { IcreateInstructorPayload } from "./user.interface";

const createInstructor  = async (payload: IcreateInstructorPayload) => { // Interface name payload.instructor onujayi adjust koro
    
    // 1. Category check (Speasility-r bodole Category)
    const categories: Category[] = [];
    for (const categoryId of payload.Category) {
        const category = await prisma.category.findUnique({
            where: {
                id: categoryId
            }
        });
        if (!category) {
            throw new Error(`Category with id ${categoryId} not found`);
        }
        categories.push(category);
    }

    // 2. User existence check
    const userExist = await prisma.user.findUnique({
        where: {
            email: payload.Instructor.email
        }
    });
    if (userExist) {
        throw new Error(`User with email ${payload.Instructor.email} already exists`);
    }

    // 3. Better-Auth signUp
    const userData = await auth.api.signUpEmail({
        body: {
            email: payload.Instructor.email,
            password: payload.password,
            name: payload.Instructor.name,
            role: Role.INSTRUCTOR, // Schema-te DOCTOR nei, INSTRUCTOR ache
        }
    });

    if (!userData || !userData.user) {
        throw new Error("User registration failed");
    }

    try {
        const result = await prisma.$transaction(async (tx) => {
            
            // 4. Instructor record create (Doctor-er bodole Instructor)
            const instructorData = await tx.instructor.create({
                data: {
                    userId: userData.user.id,
                    ...payload.Instructor
                }
            });

            // 5. Instructor_Category relation setup
            const instructorCategories = categories.map((category) => ({
                instructorId: instructorData.id,
                categoryId: category.id
            }));

            await tx.instructor_Category.createMany({
                data: instructorCategories
            });

            // 6. Fetch full record with relations
            const instructor = await tx.instructor.findUnique({
                where: {
                    id: instructorData.id
                },
                include: {
                    user: true,
                    Category: { // Relation field name schema onujayi 'Category'
                        include: {
                            category: true
                        }
                    }
                }
            });

            return instructor;
        });

        return result;

    } catch (error) {
        console.log("Error creating instructor record in database:", error);

        // Rollback: User delete jodi instructor create fail hoy
        await prisma.user.delete({
            where: {
                id: userData.user.id
            }
        });
        throw new Error("Failed to create instructor record");
    }
};

export const UserService = { createInstructor };