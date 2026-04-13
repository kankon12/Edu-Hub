import { Request, Response } from "express";


import catchAsync from "src/shared/catchAsync";
import { categoryServices } from "./category.services";
import { sendResponse } from "src/shared/sendResponse";

const createCategory = catchAsync (async (req:Request,res:Response)=>{
   const payload = req.body;
  const result = await categoryServices.createCategory(payload)
  sendResponse(res, {
        httpStatusCode: 201,
        success: true,
        message: "Category created successfully",
        data: result
    });
   
})


const getAllcategory = catchAsync(async(req:Request,res:Response)=>{
     const result = await categoryServices.getAllCategory()
     sendResponse(res, {
        httpStatusCode: 200,
        success: true,
        message: " All Category get successfully",
        data: result
    });
})


const deleteCategory = catchAsync(async (req:Request,res:Response)=>{
  const id = req.params.id
  const result = await categoryServices.deleteCategory(id as string)

  sendResponse(res, {
        httpStatusCode: 200,
        success: true,
        message: "Category deleted successfully",
        data: result
    });
})
export const categoryController = {
   createCategory,
   getAllcategory,
   deleteCategory
};