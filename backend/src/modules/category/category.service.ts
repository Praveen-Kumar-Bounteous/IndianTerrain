import { prisma } from "../../config/prisma.js";


export const getCategories = async () => {
    try {
        const categories = await prisma.category.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
        return categories;
    } catch (error: any) {
        throw new error("Failed to fetch Categories");
    }
};