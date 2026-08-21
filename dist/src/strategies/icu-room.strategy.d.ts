import { RoomStrategy, ResourceRequirement } from '../common/interfaces/room-strategy.interface';
import { RoomType } from '../common/enums/room-type.enum';
export declare class IcuRoomStrategy implements RoomStrategy {
    getRoomType(): RoomType;
    getRequiredResources(): ResourceRequirement[];
}
