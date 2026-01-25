# Database Setup Guide

This guide will help you set up the database for your Personal Portfolio project.

## Prerequisites

1. **Neon Database Account**: Sign up at [neon.tech](https://neon.tech)
2. **Node.js**: Version 18 or higher
3. **npm**: Package manager

## Step 1: Create Neon Database

1. Go to [neon.tech](https://neon.tech) and create an account
2. Create a new project
3. Copy your database connection string from the dashboard

## Step 2: Environment Setup

1. Copy the environment example file:
   ```bash
   cp env.example .env
   ```

2. Edit `.env` and add your Neon database URL:
   ```env
   DATABASE_URL="postgresql://your-username:your-password@ep-xxx-xxx-xxx.region.aws.neon.tech/neondb?sslmode=require"
   NODE_ENV="development"
   ```

## Step 3: Install Dependencies

```bash
npm install
```

## Step 4: Push Database Schema

```bash
npm run db:push
```

This will create all the necessary tables in your database.

## Step 5: Seed Database (Optional)

To populate your database with sample data:

```bash
npm run db:seed
```

This will add sample projects, skills, experience, and education data.

## Step 6: Verify Setup

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open Drizzle Studio to view your database:
   ```bash
   npm run db:studio
   ```

## Database Schema

The database includes the following tables:

- **users**: Admin users for authentication
- **projects**: Portfolio projects with details
- **skills**: Technical skills organized by category
- **contactMessages**: Contact form submissions
- **blogPosts**: Blog articles
- **experience**: Work experience entries
- **education**: Educational background

## Available Scripts

- `npm run db:push` - Push schema changes to database
- `npm run db:generate` - Generate migration files
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Drizzle Studio
- `npm run db:seed` - Seed database with sample data

## Troubleshooting

### Common Issues

1. **DATABASE_URL not set**: Make sure you have a `.env` file with your database URL
2. **Connection failed**: Verify your Neon database is active and the URL is correct
3. **Permission denied**: Ensure your database user has the necessary permissions

### Getting Help

- Check the [Drizzle ORM documentation](https://orm.drizzle.team/)
- Visit [Neon Database docs](https://neon.tech/docs)
- Review the database utility functions in `src/lib/server/db/utils.ts`
