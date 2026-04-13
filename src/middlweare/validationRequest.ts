import { Request, Response, NextFunction } from "express";
import z, { ZodObject } from "zod";


export const validaterequest = (zodSchema : z.ZodObject) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const parsedResult = zodSchema.safeParse(req.body);
        if (!parsedResult.success) {
            return next(parsedResult.error);
        }
        req.body = parsedResult.data;
        next();
    };
};