import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core';

const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey().notNull(),
  name: varchar('name', {
    length: 255,
  }).notNull(),
  email: varchar('email').notNull().unique(),
  password: varchar('password').notNull(),
  refresh_token: varchar('refresh_token'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export default users;
