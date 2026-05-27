import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const globalForDb = global as unknown as { 
  prisma: PrismaClient;
  pool: Pool;
};

const pool = globalForDb.pool || new Pool({ connectionString: process.env.DATABASE_URL });

const adapter = new PrismaPg(pool);

export const prisma = globalForDb.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') {
  globalForDb.prisma = prisma;
  globalForDb.pool = pool;
}

export default prisma;