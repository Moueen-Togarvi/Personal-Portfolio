import { PrismaClient } from '@prisma/client'

const withTimeouts = (raw: string | undefined) => {
    if (!raw) return undefined;
    try {
        const url = new URL(raw);
        // For Neon/Pooler, short timeouts fail fast so the page can show its fallback content
        url.searchParams.set('connect_timeout', '10');
        url.searchParams.set('pool_timeout', '10');
        return url.toString();
    } catch {
        return raw;
    }
};

const createPrismaClient = () => {
    const url = withTimeouts(process.env.DATABASE_URL);
    return new PrismaClient({
        log: ['error', 'warn'],
        ...(url ? { datasources: { db: { url } } } : {})
    });
};

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
