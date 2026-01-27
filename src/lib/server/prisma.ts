import { PrismaClient } from '@prisma/client'

const createPrismaClient = () => {
    console.log('--- Initializing New Prisma Client with timeouts ---');
    // For Neon/Pooler, we want short timeouts in dev to fail fast and show fallbacks
    return new PrismaClient({
        log: ['error', 'warn'],
        datasources: {
            db: {
                url: process.env.DATABASE_URL + "&connect_timeout=10&pool_timeout=10"
            }
        }
    });
};

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
