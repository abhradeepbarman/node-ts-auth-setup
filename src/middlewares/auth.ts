import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config';
import CustomErrorHandler from '../utils/CustomErrorHandler';

const auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token =
      req.headers.authorization?.split(' ')[1] || req.cookies['accessToken'];

    if (!token) {
      return next(CustomErrorHandler.unAuthorized());
    }

    const decoded = jwt.verify(token, config.ACCESS_SECRET) as JWTPayload;

    if (!decoded || !decoded.id) {
      return next(CustomErrorHandler.unAuthorized());
    }

    req.user = decoded;
    next();
  } catch (error) {
    next(error);
  }
};

export default auth;
