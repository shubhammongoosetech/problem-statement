import { ResourceType } from '../enums/resource-type.enum';
import { RoomType } from '../enums/room-type.enum';
export interface ResourceRequirement {
    resourceType: ResourceType;
    quantity: number;
}
export interface RoomStrategy {
    getRoomType(): RoomType;
    getRequiredResources(): ResourceRequirement[];
}
