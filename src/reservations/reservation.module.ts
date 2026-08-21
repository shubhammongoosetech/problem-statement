import { Module } from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { ReservationController } from './reservation.controller';
import { RoomStrategyFactory } from './room-strategy.factory';
import { NormalRoomStrategy } from '../strategies/normal-room.strategy';
import { OxygenRoomStrategy } from '../strategies/oxygen-room.strategy';
import { IcuRoomStrategy } from '../strategies/icu-room.strategy';

// Note: no TypeOrmModule.forFeature() needed — PrismaModule is global
@Module({
  controllers: [ReservationController],
  providers: [
    ReservationService,
    RoomStrategyFactory,
    NormalRoomStrategy,
    OxygenRoomStrategy,
    IcuRoomStrategy,
  ],
})
export class ReservationModule {}
