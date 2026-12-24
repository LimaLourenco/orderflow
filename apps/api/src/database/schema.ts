import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core';

// Cliente
export const customers = pgTable('customers', { 
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 150 }).notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),

    createdAt: timestamp('created_at', {
        withTimezone: true,
    })
    .defaultNow()
    .notNull(),
});
