import { Module } from '@nestjs/common';
import { RoomService } from './room.service';
import { RoomController } from './room.controller';

// Note: no TypeOrmModule.forFeature() needed — PrismaModule is global
@Module({
  controllers: [RoomController],
  providers: [RoomService],
})
export class RoomModule {}
