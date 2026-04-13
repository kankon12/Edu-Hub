
import { NextFunction, Request, Response } from "express";
import status from "http-status";
import z from "zod";
import { envConfig } from "../config/env.js";
import { TErrorResponse, TErrorSources } from "src/interface/error.interface.js";
import { handleZodError } from "src/errorHelper/handalZodError.js";
import AppError from "src/errorHelper/appError.js";


export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    if (envConfig.NODE_ENV === 'development') {
        console.log("🔥 Error from Global Error Handler:", err);
    }

    
    let statusCode: number = status.INTERNAL_SERVER_ERROR;
    let message: string = 'Internal Server Error';
    let errorSources: TErrorSources[] = [
        {
            path: '',
            message: 'Something went wrong',
        }
    ];
    let stack: string | undefined = err?.stack;

    
    if (err instanceof z.ZodError) {
        const simplifiedError = handleZodError(err);
        statusCode = simplifiedError.statusCode;
        message = simplifiedError.message;
        errorSources = simplifiedError.errorSources;
    } 
  
    else if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
        errorSources = [
            {
                path: '',
                message: err.message
            }
        ];
    }
    
    else if (err instanceof Error) {
        message = err.message;
        errorSources = [
            {
                path: '',
                message: err.message
            }
        ];
    }

  
    const errorResponse: TErrorResponse = {
        success: false,
        message: message || "Internal Server Error",
        errorSources,
    };

    
    if (envConfig.NODE_ENV === 'development') {
        errorResponse.error = err;
        errorResponse.stack = stack;
    }

    return res.status(statusCode).json(errorResponse);
};