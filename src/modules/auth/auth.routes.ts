import { Router } from "express";
import { authController } from "./auth.controller";

const route = Router();
route.post("/signin",authController.signInStudent)
route.post("/signup",authController.signUpStudent)
export const authRoute = route;