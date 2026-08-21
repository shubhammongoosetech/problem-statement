import { NormalRoomStrategy } from '../src/strategies/normal-room.strategy';
import { OxygenRoomStrategy } from '../src/strategies/oxygen-room.strategy';
import { IcuRoomStrategy } from '../src/strategies/icu-room.strategy';
import { RoomStrategyFactory } from '../src/reservations/room-strategy.factory';
import { RoomType } from '../src/common/enums/room-type.enum';
import { ResourceType } from '../src/common/enums/resource-type.enum';
import { BadRequestException } from '@nestjs/common';

describe('Strategy Pattern — Room Resource Requirements', () => {
  it('Normal room requires 1 flat bed and 2 normal masks', () => {
    const strategy = new NormalRoomStrategy();
    const resources = strategy.getRequiredResources();
    expect(resources).toEqual([
      { resourceType: ResourceType.FLAT_BED, quantity: 1 },
      { resourceType: ResourceType.NORMAL_MASK, quantity: 2 },
    ]);
  });

  it('Oxygen room requires 2 oxygen cylinders, 1 recliner bed, 2 non-rebreather masks', () => {
    const strategy = new OxygenRoomStrategy();
    const resources = strategy.getRequiredResources();
    expect(resources).toEqual([
      { resourceType: ResourceType.OXYGEN_CYLINDER, quantity: 2 },
      { resourceType: ResourceType.RECLINER_BED, quantity: 1 },
      { resourceType: ResourceType.NON_REBREATHER_MASK, quantity: 2 },
    ]);
  });

  it('ICU requires 1 ventilator, 1 recliner bed, 1 oxygen cylinder', () => {
    const strategy = new IcuRoomStrategy();
    const resources = strategy.getRequiredResources();
    expect(resources).toEqual([
      { resourceType: ResourceType.VENTILATOR, quantity: 1 },
      { resourceType: ResourceType.RECLINER_BED, quantity: 1 },
      { resourceType: ResourceType.OXYGEN_CYLINDER, quantity: 1 },
    ]);
  });
});

describe('Factory Pattern — RoomStrategyFactory', () => {
  const factory = new RoomStrategyFactory(
    new NormalRoomStrategy(),
    new OxygenRoomStrategy(),
    new IcuRoomStrategy(),
  );

  it('returns NormalRoomStrategy for NORMAL', () => {
    expect(factory.getStrategy(RoomType.NORMAL)).toBeInstanceOf(NormalRoomStrategy);
  });

  it('returns OxygenRoomStrategy for OXYGEN', () => {
    expect(factory.getStrategy(RoomType.OXYGEN)).toBeInstanceOf(OxygenRoomStrategy);
  });

  it('returns IcuRoomStrategy for ICU', () => {
    expect(factory.getStrategy(RoomType.ICU)).toBeInstanceOf(IcuRoomStrategy);
  });

  it('throws BadRequestException for an invalid room type', () => {
    expect(() => factory.getStrategy('CARDIOLOGY' as RoomType)).toThrow(BadRequestException);
  });
});
