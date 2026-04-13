import status from "http-status";
import z from "zod";
import { TSimplifiedError, TErrorSources } from "../interface/error.interface.js";

export const handleZodError = (err: z.ZodError): TSimplifiedError => {
    const statusCode = status.BAD_REQUEST;
    const message = "Zod Validation Error";
    
    const errorSources: TErrorSources[] = err.issues.map(issue => ({
        path: issue.path.join(" => "),
        message: issue.message
    }));

    return {
        success: false,
        message,
        errorSources,
        statusCode, 
    };
};