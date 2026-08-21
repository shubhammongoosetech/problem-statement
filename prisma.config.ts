import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

// Prisma 7+: database connection is configured here, not in schema.prisma.
// The DATABASE_URL is read from the .env file.
export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: env('DATABASE_URL'),
  },
});
