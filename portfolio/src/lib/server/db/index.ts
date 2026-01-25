import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from './schema';
import { env } from '$env/dynamic/private';

if (!env.DATABASE_URL) {
	throw new Error('DATABASE_URL environment variable is not set. Please check your .env file.');
}

const client = neon(env.DATABASE_URL);

export const db = drizzle(client, { schema });

// Export schema for use in other parts of the application
export { schema };

// Export types for better TypeScript support
export type Database = typeof db;
export type Schema = typeof schema;
