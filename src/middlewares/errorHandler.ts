import { NextFunction, Request, Response } from 'express';
import { JsonWebTokenError } from 'jsonwebtoken';
import { ZodError } from 'zod';
import CustomErrorHandler from '../utils/CustomErrorHandler';
import { formatError } from '../utils/formatError';
import ResponseHandler from '../utils/ResponseHandler';

const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = 500;
  let message: string = 'Internal Server Error';
  let data: object | null = null;

  if (err instanceof ZodError) {
    statusCode = 422;
    message = 'Validation Error';
    data = formatError(err);
  }

  if (err instanceof JsonWebTokenError) {
    statusCode = 401;
    message = 'Unauthorized';
  }

  if (err instanceof CustomErrorHandler) {
    statusCode = err.status;
    message = err.message;
  }

  return res.send(ResponseHandler(statusCode, message, data));
};

export default errorHandler;
