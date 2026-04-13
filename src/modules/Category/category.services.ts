import { Category } from "../../../generated/prisma/index"
import prisma from "../../lib/prisma";

const createCategory = async (payload: Category) => {
    const result = await prisma.category.create({
        data: payload,
    });
    return result;
};

const getAllCategory = async (): Promise<Category[]> => {
    const categories = await prisma.category.findMany();
    return categories;
};

const deleteCategory = async (id: string): Promise<Category> => {

    const deletedCategory = await prisma.category.delete({
        where: {
            id,
        },
    });
    return deletedCategory;
};

export const categoryServices = {
    createCategory,
    getAllCategory,
    deleteCategory,
};