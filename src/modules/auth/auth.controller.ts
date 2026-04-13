import { Request ,Response} from "express"
import catchAsync from "src/shared/catchAsync"
import { authService } from "./auth.services"
import { sendResponse } from "src/shared/sendResponse"
import status from "http-status";

const  signUpStudent =  catchAsync (async(req:Request,res:Response) =>{
    const payload = req.body
    const result =  await  authService.signupStudent(payload);
     sendResponse(res, {
            httpStatusCode:status.CREATED,
            success: true,
            message: "Student registered successfully",
            data: result
        });
})


const signInStudent = catchAsync(async(req:Request,res:Response)=>{
   const payload = req.body;
   const data = await authService.signInStudent(payload);
   sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "User logged in successfully",
        data: data
    });
})
export const authController = {
    signUpStudent,
    signInStudent
}