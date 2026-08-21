import { RoomStrategy, ResourceRequirement } from '../common/interfaces/room-strategy.interface';
import { RoomType } from '../common/enums/room-type.enum';
export declare class NormalRoomStrategy implements RoomStrategy {
    getRoomType(): RoomType;
    getRequiredResources(): ResourceRequirement[];
}
