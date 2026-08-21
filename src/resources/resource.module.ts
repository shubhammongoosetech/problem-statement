import { Module } from '@nestjs/common';
import { ResourceService } from './resource.service';
import { ResourceController } from './resource.controller';

// Note: no TypeOrmModule.forFeature() needed — PrismaModule is global
@Module({
  controllers: [ResourceController],
  providers: [ResourceService],
})
export class ResourceModule {}
