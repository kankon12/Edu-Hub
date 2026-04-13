import catchAsync from "src/shared/catchAsync";
import { UserService } from "./user.service";
import { sendResponse } from "src/shared/sendResponse";
import status from "http-status";
const createInstructor = catchAsync(async (req, res) => {
    const payload = req.body;

    const result = await UserService.createInstructor(payload)
    sendResponse(res, {
        httpStatusCode: status.CREATED,
        success: true,
        message: "Instructor registered in successfully",
        data: result
    });

})


export const UserController = {
    createInstructor
}