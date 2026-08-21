import { RoomStrategy, ResourceRequirement } from '../common/interfaces/room-strategy.interface';
import { RoomType } from '../common/enums/room-type.enum';
export declare class OxygenRoomStrategy implements RoomStrategy {
    getRoomType(): RoomType;
    getRequiredResources(): ResourceRequirement[];
}
