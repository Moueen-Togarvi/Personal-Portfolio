import { pgTable, serial, text, timestamp, integer, boolean, varchar } from 'drizzle-orm/pg-core';

// Users table for admin/authentication
export const users = pgTable('users', {
	id: serial('id').primaryKey(),
	email: varchar('email', { length: 255 }).notNull().unique(),
	name: varchar('name', { length: 255 }).notNull(),
	password: varchar('password', { length: 255 }).notNull(),
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Projects table for portfolio projects
export const projects = pgTable('projects', {
	id: serial('id').primaryKey(),
	title: varchar('title', { length: 255 }).notNull(),
	description: text('description').notNull(),
	imageUrl: varchar('image_url', { length: 500 }),
	githubUrl: varchar('github_url', { length: 500 }),
	liveUrl: varchar('live_url', { length: 500 }),
	technologies: text('technologies'), // JSON string of technologies
	featured: boolean('featured').default(false),
	order: integer('order').default(0),
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Skills table for technical skills
export const skills = pgTable('skills', {
	id: serial('id').primaryKey(),
	name: varchar('name', { length: 100 }).notNull(),
	category: varchar('category', { length: 50 }).notNull(), // e.g., 'frontend', 'backend', 'tools'
	proficiency: integer('proficiency').default(1), // 1-5 scale
	icon: varchar('icon', { length: 100 }),
	order: integer('order').default(0),
	createdAt: timestamp('created_at').defaultNow().notNull()
});

// Contact messages table
export const contactMessages = pgTable('contact_messages', {
	id: serial('id').primaryKey(),
	name: varchar('name', { length: 255 }).notNull(),
	email: varchar('email', { length: 255 }).notNull(),
	subject: varchar('subject', { length: 255 }).notNull(),
	message: text('message').notNull(),
	read: boolean('read').default(false),
	createdAt: timestamp('created_at').defaultNow().notNull()
});

// Blog posts table
export const blogPosts = pgTable('blog_posts', {
	id: serial('id').primaryKey(),
	title: varchar('title', { length: 255 }).notNull(),
	slug: varchar('slug', { length: 255 }).notNull().unique(),
	content: text('content').notNull(),
	excerpt: text('excerpt'),
	featuredImage: varchar('featured_image', { length: 500 }),
	published: boolean('published').default(false),
	authorId: integer('author_id').references(() => users.id),
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Experience table for work experience
export const experience = pgTable('experience', {
	id: serial('id').primaryKey(),
	title: varchar('title', { length: 255 }).notNull(),
	company: varchar('company', { length: 255 }).notNull(),
	location: varchar('location', { length: 255 }),
	startDate: timestamp('start_date').notNull(),
	endDate: timestamp('end_date'),
	current: boolean('current').default(false),
	description: text('description').notNull(),
	technologies: text('technologies'), // JSON string
	order: integer('order').default(0),
	createdAt: timestamp('created_at').defaultNow().notNull()
});

// Education table
export const education = pgTable('education', {
	id: serial('id').primaryKey(),
	degree: varchar('degree', { length: 255 }).notNull(),
	institution: varchar('institution', { length: 255 }).notNull(),
	location: varchar('location', { length: 255 }),
	startDate: timestamp('start_date').notNull(),
	endDate: timestamp('end_date'),
	current: boolean('current').default(false),
	description: text('description'),
	gpa: varchar('gpa', { length: 10 }),
	order: integer('order').default(0),
	createdAt: timestamp('created_at').defaultNow().notNull()
});
