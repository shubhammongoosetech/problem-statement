"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomStrategyFactory = void 0;
const common_1 = require("@nestjs/common");
const room_type_enum_1 = require("../common/enums/room-type.enum");
const normal_room_strategy_1 = require("../strategies/normal-room.strategy");
const oxygen_room_strategy_1 = require("../strategies/oxygen-room.strategy");
const icu_room_strategy_1 = require("../strategies/icu-room.strategy");
let RoomStrategyFactory = class RoomStrategyFactory {
    normalRoom;
    oxygenRoom;
    icuRoom;
    constructor(normalRoom, oxygenRoom, icuRoom) {
        this.normalRoom = normalRoom;
        this.oxygenRoom = oxygenRoom;
        this.icuRoom = icuRoom;
    }
    getStrategy(roomType) {
        switch (roomType) {
            case room_type_enum_1.RoomType.NORMAL:
                return this.normalRoom;
            case room_type_enum_1.RoomType.OXYGEN:
                return this.oxygenRoom;
            case room_type_enum_1.RoomType.ICU:
                return this.icuRoom;
            default:
                throw new common_1.BadRequestException(`Invalid room type: ${roomType}`);
        }
    }
};
exports.RoomStrategyFactory = RoomStrategyFactory;
exports.RoomStrategyFactory = RoomStrategyFactory = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [normal_room_strategy_1.NormalRoomStrategy,
        oxygen_room_strategy_1.OxygenRoomStrategy,
        icu_room_strategy_1.IcuRoomStrategy])
], RoomStrategyFactory);
//# sourceMappingURL=room-strategy.factory.js.map