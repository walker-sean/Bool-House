import { pgTable, serial, integer, text, check } from 'drizzle-orm/pg-core';
import { user } from './auth.schema';
import { relations, sql } from 'drizzle-orm';

export const task = pgTable('task', {
	id: serial('id').primaryKey(),
	title: text('title').notNull(),
	priority: integer('priority').notNull().default(1)
});

export const address = pgTable(
	'address',
	{
		id: serial('id').primaryKey(),
		userId: text('user_id')
			.notNull()
			.unique()
			.references(() => user.id, { onDelete: 'cascade' }),
		streetAddress: text('street_address').notNull(),
		unitNumber: text('unit_number'),
		city: text('city').notNull(),
		stateCode: text('state_code').notNull(),
		zipCode: text('zipCode').notNull()
	},
	(table) => [check('two_letter_state_code', sql`LENGTH(${table.stateCode}) = 2`)]
);

export * from './auth.schema';
