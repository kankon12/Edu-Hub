import { Router } from "express";
import { categoryController } from "./category.controller";

const route = Router();

route.post("/create",categoryController.createCategory)
route.get("/get",categoryController.getAllcategory)
route.delete("/delete/:id",categoryController.deleteCategory)

export const categoryRoute = route;