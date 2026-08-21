import { RoomType } from '../common/enums/room-type.enum';
import { RoomStrategy } from '../common/interfaces/room-strategy.interface';
import { NormalRoomStrategy } from '../strategies/normal-room.strategy';
import { OxygenRoomStrategy } from '../strategies/oxygen-room.strategy';
import { IcuRoomStrategy } from '../strategies/icu-room.strategy';
export declare class RoomStrategyFactory {
    private normalRoom;
    private oxygenRoom;
    private icuRoom;
    constructor(normalRoom: NormalRoomStrategy, oxygenRoom: OxygenRoomStrategy, icuRoom: IcuRoomStrategy);
    getStrategy(roomType: RoomType): RoomStrategy;
}
