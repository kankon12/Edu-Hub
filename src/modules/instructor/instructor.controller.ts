
import status from "http-status";
import catchAsync from "src/shared/catchAsync";
import { sendResponse } from "src/shared/sendResponse";
import { Request, Response, NextFunction } from "express";
import { InstructorRoutes } from "./instructor.route";
import { instructorService } from "./instructor.services";
const getAllinstructor = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
       

        
        const data = await instructorService.getAllinstructor();

        sendResponse(res, {
            httpStatusCode:status.OK,
            success: true,
            message: "ALL instructor Get successfully",
            data: data
        });
    }
);


export const InstructorController = {
    getAllinstructor
}