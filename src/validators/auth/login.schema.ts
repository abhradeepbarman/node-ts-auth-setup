import { z } from 'zod';

const loginSchema = z.object({
  email: z
    .string({
      message: 'Email is required',
    })
    .refine(
      (email) =>
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(
          email
        ),
      {
        message: 'Invalid email',
      }
    ),
  password: z.string({
    message: 'Password is required',
  }),
});

export default loginSchema;
