import { Router } from "express";
import { categoryRoute } from "src/modules/Category/category.router";

const route =  Router();

route.use('/category',categoryRoute)

export const allRoutes = route;