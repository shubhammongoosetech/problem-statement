import { Injectable } from '@nestjs/common';
import { RoomStrategy, ResourceRequirement } from '../common/interfaces/room-strategy.interface';
import { RoomType } from '../common/enums/room-type.enum';
import { ResourceType } from '../common/enums/resource-type.enum';

@Injectable()
export class IcuRoomStrategy implements RoomStrategy {
  getRoomType(): RoomType {
    return RoomType.ICU;
  }

  getRequiredResources(): ResourceRequirement[] {
    return [
      { resourceType: ResourceType.VENTILATOR, quantity: 1 },
      { resourceType: ResourceType.RECLINER_BED, quantity: 1 },
      { resourceType: ResourceType.OXYGEN_CYLINDER, quantity: 1 },
    ];
  }
}
