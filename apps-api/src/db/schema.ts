import { pgTable, uuid, text, doublePrecision, integer, timestamp } from 'drizzle-orm/pg-core';

// TABELA 1: PRODUTOS (O ESTOQUE)
export const products = pgTable('products', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  price: doublePrecision('price').notNull(),
  quantity: integer('quantity').default(0),
});

// TABELA 2: LOGS (O HISTÓRICO DE MISSÕES)
export const logs = pgTable('logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  action: text('action').notNull(), 
  details: text('details').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});