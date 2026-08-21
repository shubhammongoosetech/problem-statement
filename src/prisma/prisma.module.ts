import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

/**
 * PrismaModule is marked @Global so that PrismaService is available
 * in every module without needing to import it explicitly.
 *
 * Just import PrismaModule once in AppModule and you're done.
 */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
