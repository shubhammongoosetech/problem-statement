import { ResourceType } from '../enums/resource-type.enum';
import { RoomType } from '../enums/room-type.enum';

// Describes how much of a resource a room needs
export interface ResourceRequirement {
  resourceType: ResourceType;
  quantity: number;
}

// Every room strategy must implement this interface (Strategy Pattern)
export interface RoomStrategy {
  getRoomType(): RoomType;
  getRequiredResources(): ResourceRequirement[];
}
