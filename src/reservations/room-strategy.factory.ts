import { Injectable, BadRequestException } from '@nestjs/common';
import { RoomType } from '../common/enums/room-type.enum';
import { RoomStrategy } from '../common/interfaces/room-strategy.interface';
import { NormalRoomStrategy } from '../strategies/normal-room.strategy';
import { OxygenRoomStrategy } from '../strategies/oxygen-room.strategy';
import { IcuRoomStrategy } from '../strategies/icu-room.strategy';

@Injectable()
export class RoomStrategyFactory {
  constructor(
    private normalRoom: NormalRoomStrategy,
    private oxygenRoom: OxygenRoomStrategy,
    private icuRoom: IcuRoomStrategy,
  ) {}

  getStrategy(roomType: RoomType): RoomStrategy {
    switch (roomType) {
      case RoomType.NORMAL:
        return this.normalRoom;
      case RoomType.OXYGEN:
        return this.oxygenRoom;
      case RoomType.ICU:
        return this.icuRoom;
      default:
        throw new BadRequestException(`Invalid room type: ${roomType}`);
    }
  }
}
