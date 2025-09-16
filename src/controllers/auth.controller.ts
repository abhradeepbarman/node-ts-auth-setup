import { NextFunction, Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import registerSchema from '../validators/auth/register.schema';
import db from '../db';
import users from '../db/schema/users';
import { and, eq } from 'drizzle-orm';
import CustomErrorHandler from '../utils/CustomErrorHandler';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import config from '../config';
import ResponseHandler from '../utils/ResponseHandler';
import loginSchema from '../validators/auth/login.schema';

export const generateTokens = (userId: string) => {
  const accessToken = jwt.sign({ id: userId }, config.ACCESS_SECRET, {
    expiresIn: '1h',
  });
  const refreshToken = jwt.sign({ id: userId }, config.REFRESH_SECRET, {
    expiresIn: '7d',
  });
  return { accessToken, refreshToken };
};

export const setCookies = (
  res: Response,
  accessToken: string,
  refreshToken: string
) => {
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    maxAge: 60 * 60 * 1000,
    sameSite: 'lax',
    secure: config.NODE_ENV === 'production',
  });
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    sameSite: 'lax',
    secure: config.NODE_ENV === 'production',
  });

  return res;
};

const authController = {
  register: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const body = registerSchema.parse(req.body);
      const { name, email, password } = body;
      let accessTokenString = '';

      const existingUser = await db.query.users.findFirst({
        where: eq(users.email, email),
      });

      if (existingUser) {
        return next(CustomErrorHandler.badRequest('User already exists'));
      }

      const hashedPassword = await bcrypt.hash(password, 12);

      const [newUser] = await db.transaction(async (tx) => {
        const [insertedUser] = await tx
          .insert(users)
          .values({
            name,
            email,
            password: hashedPassword,
          })
          .returning();

        const { accessToken, refreshToken } = generateTokens(insertedUser.id);
        accessTokenString = accessToken;
        res = setCookies(res, accessToken, refreshToken);

        const [updatedUser] = await tx
          .update(users)
          .set({ refresh_token: refreshToken })
          .where(eq(users.id, insertedUser.id))
          .returning({
            id: users.id,
            name: users.name,
            email: users.email,
          });
        return [updatedUser];
      });

      return res.status(201).send(
        ResponseHandler(201, 'User Registered Successfully', {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          accessToken: accessTokenString,
        })
      );
    }
  ),

  login: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const body = loginSchema.parse(req.body);
      const { email, password } = body;

      const existingUser = await db.query.users.findFirst({
        where: eq(users.email, email),
      });

      if (!existingUser) {
        return next(CustomErrorHandler.unAuthorized());
      }

      const isPasswordValid = await bcrypt.compare(
        password,
        existingUser.password
      );

      if (!isPasswordValid) {
        return next(CustomErrorHandler.wrongCredentials());
      }

      const { accessToken, refreshToken } = generateTokens(existingUser.id);

      const [updateUser] = await db
        .update(users)
        .set({
          refresh_token: refreshToken,
        })
        .where(eq(users.id, existingUser.id))
        .returning();

      res = setCookies(res, accessToken, refreshToken);

      return res.status(200).send(
        ResponseHandler(200, 'User logged in successfully', {
          id: updateUser?.id,
          name: updateUser?.name,
          email: updateUser?.email,
          accessToken,
        })
      );
    }
  ),

  logout: asyncHandler(async (req: Request, res: Response) => {
    const id = req.user.id;

    const [data] = await db
      .update(users)
      .set({ refresh_token: null })
      .where(eq(users.id, id))
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
      });

    return res
      .status(200)
      .clearCookie('accessToken')
      .clearCookie('refreshToken')
      .send(ResponseHandler(200, 'User logged out successfully', data));
  }),

  refresh: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const token = req.cookies.refreshToken;

      if (!token) {
        return next(CustomErrorHandler.unAuthorized());
      }

      const decoded = jwt.verify(token, config.REFRESH_SECRET) as JWTPayload;

      if (!decoded) {
        return next(CustomErrorHandler.unAuthorized());
      }

      const userDetails = await db.query.users.findFirst({
        where: and(eq(users.id, decoded.id), eq(users.refresh_token, token)),
      });

      if (!userDetails) {
        return next(CustomErrorHandler.unAuthorized());
      }

      const { accessToken, refreshToken } = generateTokens(userDetails.id);

      await db
        .update(users)
        .set({ refresh_token: refreshToken })
        .where(eq(users.id, userDetails.id));

      res = setCookies(res, accessToken, refreshToken);
      return res.status(200).send(
        ResponseHandler(200, 'Refresh token generated', {
          accessToken,
        })
      );
    }
  ),
};

export default authController;
