import { Router } from "express";
import { InstructorController } from "./instructor.controller";


const router = Router();

router.get("/", InstructorController.getAllinstructor)


export const InstructorRoutes = router;