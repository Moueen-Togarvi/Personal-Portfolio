import { db } from './index.js';
import { eq, desc, asc } from 'drizzle-orm';
import { projects, skills, contactMessages, blogPosts, experience, education, users } from './schema.js';

// Project utilities
export async function getAllProjects() {
	return await db.select().from(projects).orderBy(asc(projects.order));
}

export async function getFeaturedProjects() {
	return await db.select().from(projects).where(eq(projects.featured, true)).orderBy(asc(projects.order));
}

export async function getProjectById(id: number) {
	const result = await db.select().from(projects).where(eq(projects.id, id));
	return result[0];
}

// Skills utilities
export async function getAllSkills() {
	return await db.select().from(skills).orderBy(asc(skills.order));
}

export async function getSkillsByCategory(category: string) {
	return await db.select().from(skills).where(eq(skills.category, category)).orderBy(asc(skills.order));
}

// Contact utilities
export async function createContactMessage(data: {
	name: string;
	email: string;
	subject: string;
	message: string;
}) {
	return await db.insert(contactMessages).values(data).returning();
}

export async function getUnreadMessages() {
	return await db.select().from(contactMessages).where(eq(contactMessages.read, false)).orderBy(desc(contactMessages.createdAt));
}

// Blog utilities
export async function getPublishedPosts() {
	return await db.select().from(blogPosts).where(eq(blogPosts.published, true)).orderBy(desc(blogPosts.createdAt));
}

export async function getPostBySlug(slug: string) {
	const result = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
	return result[0];
}

// Experience utilities
export async function getAllExperience() {
	return await db.select().from(experience).orderBy(desc(experience.startDate));
}

// Education utilities
export async function getAllEducation() {
	return await db.select().from(education).orderBy(desc(education.startDate));
}

// User utilities
export async function getUserByEmail(email: string) {
	const result = await db.select().from(users).where(eq(users.email, email));
	return result[0];
}

export async function createUser(data: {
	email: string;
	name: string;
	password: string;
}) {
	return await db.insert(users).values(data).returning();
}
