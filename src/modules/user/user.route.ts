import { Router } from "express";
import { UserController } from "./user.controller";
import { validaterequest } from "src/middlweare/validationRequest";
import { InstructorValidations } from "./user.validation";

const route = Router()
route.post("/create-instructor",validaterequest(InstructorValidations.createInstructorValidationSchema), UserController.createInstructor)
export const userRouters = route;