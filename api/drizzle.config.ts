import { defineConfig } from 'drizzle-kit';

process.loadEnvFile();

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error('DATABASE_URL is missing');
}

export default defineConfig({
  out: './drizzle',
  schema: './src/database/schema/*.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url,
  },
});
