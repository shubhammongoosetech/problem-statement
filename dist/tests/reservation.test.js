"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const normal_room_strategy_1 = require("../src/strategies/normal-room.strategy");
const oxygen_room_strategy_1 = require("../src/strategies/oxygen-room.strategy");
const icu_room_strategy_1 = require("../src/strategies/icu-room.strategy");
const room_strategy_factory_1 = require("../src/reservations/room-strategy.factory");
const room_type_enum_1 = require("../src/common/enums/room-type.enum");
const resource_type_enum_1 = require("../src/common/enums/resource-type.enum");
const common_1 = require("@nestjs/common");
describe('Strategy Pattern — Room Resource Requirements', () => {
    it('Normal room requires 1 flat bed and 2 normal masks', () => {
        const strategy = new normal_room_strategy_1.NormalRoomStrategy();
        const resources = strategy.getRequiredResources();
        expect(resources).toEqual([
            { resourceType: resource_type_enum_1.ResourceType.FLAT_BED, quantity: 1 },
            { resourceType: resource_type_enum_1.ResourceType.NORMAL_MASK, quantity: 2 },
        ]);
    });
    it('Oxygen room requires 2 oxygen cylinders, 1 recliner bed, 2 non-rebreather masks', () => {
        const strategy = new oxygen_room_strategy_1.OxygenRoomStrategy();
        const resources = strategy.getRequiredResources();
        expect(resources).toEqual([
            { resourceType: resource_type_enum_1.ResourceType.OXYGEN_CYLINDER, quantity: 2 },
            { resourceType: resource_type_enum_1.ResourceType.RECLINER_BED, quantity: 1 },
            { resourceType: resource_type_enum_1.ResourceType.NON_REBREATHER_MASK, quantity: 2 },
        ]);
    });
    it('ICU requires 1 ventilator, 1 recliner bed, 1 oxygen cylinder', () => {
        const strategy = new icu_room_strategy_1.IcuRoomStrategy();
        const resources = strategy.getRequiredResources();
        expect(resources).toEqual([
            { resourceType: resource_type_enum_1.ResourceType.VENTILATOR, quantity: 1 },
            { resourceType: resource_type_enum_1.ResourceType.RECLINER_BED, quantity: 1 },
            { resourceType: resource_type_enum_1.ResourceType.OXYGEN_CYLINDER, quantity: 1 },
        ]);
    });
});
describe('Factory Pattern — RoomStrategyFactory', () => {
    const factory = new room_strategy_factory_1.RoomStrategyFactory(new normal_room_strategy_1.NormalRoomStrategy(), new oxygen_room_strategy_1.OxygenRoomStrategy(), new icu_room_strategy_1.IcuRoomStrategy());
    it('returns NormalRoomStrategy for NORMAL', () => {
        expect(factory.getStrategy(room_type_enum_1.RoomType.NORMAL)).toBeInstanceOf(normal_room_strategy_1.NormalRoomStrategy);
    });
    it('returns OxygenRoomStrategy for OXYGEN', () => {
        expect(factory.getStrategy(room_type_enum_1.RoomType.OXYGEN)).toBeInstanceOf(oxygen_room_strategy_1.OxygenRoomStrategy);
    });
    it('returns IcuRoomStrategy for ICU', () => {
        expect(factory.getStrategy(room_type_enum_1.RoomType.ICU)).toBeInstanceOf(icu_room_strategy_1.IcuRoomStrategy);
    });
    it('throws BadRequestException for an invalid room type', () => {
        expect(() => factory.getStrategy('CARDIOLOGY')).toThrow(common_1.BadRequestException);
    });
});
//# sourceMappingURL=reservation.test.js.map