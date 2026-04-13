import prisma from "../../lib/prisma";
import { auth } from "../../lib/auth";


interface ISignupPayload {
    name: string;
    email: string;
    password: string;
    phoneNumber: string;
}

const signupStudent = async (payload: ISignupPayload) => {
    const { name, email, password, phoneNumber } = payload;

    const userResponse = await auth.api.signUpEmail({
        body: {
            name,
            email,
            password
        }
    });

    if (!userResponse || !userResponse.user) {
        throw new Error("User registration failed");
    }

    try {

        const student = await prisma.$transaction(async (tx) => {
            const newStudent = await tx.student.create({
                data: {
                    name: payload.name,
                    email: payload.email,
                    phoneNumber: payload.phoneNumber,
                    userId: userResponse.user.id
                }
            });
            return newStudent;
        });

        return {
            user: userResponse.user,
            student
        };
    } catch (error) {
        console.error("Error creating Student record:", error);

        await prisma.user.delete({
            where: { id: userResponse.user.id }
        });

        throw new Error("Failed to create Student record, user rolled back");
    }
};

interface LoginUserPayload {
    email: string;
    password: string;
}

const signInStudent = async (payload : LoginUserPayload) =>{
  const { email, password } = payload;
  const result = await auth.api.signInEmail({
    body: {
            email,
            password
        }
  })
}
export const authService = {
    signupStudent,
    signInStudent
};