import { Injectable } from '@nestjs/common';
import { RoomStrategy, ResourceRequirement } from '../common/interfaces/room-strategy.interface';
import { RoomType } from '../common/enums/room-type.enum';
import { ResourceType } from '../common/enums/resource-type.enum';

@Injectable()
export class NormalRoomStrategy implements RoomStrategy {
  getRoomType(): RoomType {
    return RoomType.NORMAL;
  }

  getRequiredResources(): ResourceRequirement[] {
    return [
      { resourceType: ResourceType.FLAT_BED, quantity: 1 },
      { resourceType: ResourceType.NORMAL_MASK, quantity: 2 },
    ];
  }
}
