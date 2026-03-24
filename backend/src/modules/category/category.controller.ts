import { Request, Response } from "express";
import { getCategories } from "./category.service.js";

export const getCategoriesController = async (_req: Request, res: Response) => {
    try{
        const categories = await getCategories();
        res.status(200).json({
            success: true,
            data: categories
        });
    } catch (error: any){
        res.status(500).json({
            success: false,
            message: error.message || "Something went wrong"
        });
    }
};