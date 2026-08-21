import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

/**
 * PrismaService wraps PrismaClient and handles connecting/disconnecting
 * automatically with the NestJS module lifecycle.
 *
 * Inject this service anywhere you need database access — no need to
 * register individual repositories like in TypeORM.
 *
 * Prisma 7+: requires a driver adapter (@prisma/adapter-pg for PostgreSQL).
 * The generated client lives at src/generated/prisma (not node_modules).
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    // PrismaPg is the driver adapter that connects Prisma to PostgreSQL
    const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
