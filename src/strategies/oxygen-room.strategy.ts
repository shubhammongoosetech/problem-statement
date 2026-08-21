import { Injectable } from '@nestjs/common';
import { RoomStrategy, ResourceRequirement } from '../common/interfaces/room-strategy.interface';
import { RoomType } from '../common/enums/room-type.enum';
import { ResourceType } from '../common/enums/resource-type.enum';

@Injectable()
export class OxygenRoomStrategy implements RoomStrategy {
  getRoomType(): RoomType {
    return RoomType.OXYGEN;
  }

  getRequiredResources(): ResourceRequirement[] {
    return [
      { resourceType: ResourceType.OXYGEN_CYLINDER, quantity: 2 },
      { resourceType: ResourceType.RECLINER_BED, quantity: 1 },
      { resourceType: ResourceType.NON_REBREATHER_MASK, quantity: 2 },
    ];
  }
}
