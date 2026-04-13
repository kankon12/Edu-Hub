import { Router } from "express";
import { authRoute } from "src/modules/auth/auth.routes";
import { categoryRoute } from "src/modules/Category/category.router";
import { InstructorRoutes } from "src/modules/instructor/instructor.route";
import { userRouters } from "src/modules/user/user.route";

const route =  Router();

route.use('/category',categoryRoute)
route.use("/auth",authRoute)
route.use("/user",userRouters)
route.use("/instructor",InstructorRoutes)

export const allRoutes = route;