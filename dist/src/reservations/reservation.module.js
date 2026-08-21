"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationModule = void 0;
const common_1 = require("@nestjs/common");
const reservation_service_1 = require("./reservation.service");
const reservation_controller_1 = require("./reservation.controller");
const room_strategy_factory_1 = require("./room-strategy.factory");
const normal_room_strategy_1 = require("../strategies/normal-room.strategy");
const oxygen_room_strategy_1 = require("../strategies/oxygen-room.strategy");
const icu_room_strategy_1 = require("../strategies/icu-room.strategy");
let ReservationModule = class ReservationModule {
};
exports.ReservationModule = ReservationModule;
exports.ReservationModule = ReservationModule = __decorate([
    (0, common_1.Module)({
        controllers: [reservation_controller_1.ReservationController],
        providers: [
            reservation_service_1.ReservationService,
            room_strategy_factory_1.RoomStrategyFactory,
            normal_room_strategy_1.NormalRoomStrategy,
            oxygen_room_strategy_1.OxygenRoomStrategy,
            icu_room_strategy_1.IcuRoomStrategy,
        ],
    })
], ReservationModule);
//# sourceMappingURL=reservation.module.js.map