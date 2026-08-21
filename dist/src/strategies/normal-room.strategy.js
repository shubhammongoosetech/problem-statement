"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NormalRoomStrategy = void 0;
const common_1 = require("@nestjs/common");
const room_type_enum_1 = require("../common/enums/room-type.enum");
const resource_type_enum_1 = require("../common/enums/resource-type.enum");
let NormalRoomStrategy = class NormalRoomStrategy {
    getRoomType() {
        return room_type_enum_1.RoomType.NORMAL;
    }
    getRequiredResources() {
        return [
            { resourceType: resource_type_enum_1.ResourceType.FLAT_BED, quantity: 1 },
            { resourceType: resource_type_enum_1.ResourceType.NORMAL_MASK, quantity: 2 },
        ];
    }
};
exports.NormalRoomStrategy = NormalRoomStrategy;
exports.NormalRoomStrategy = NormalRoomStrategy = __decorate([
    (0, common_1.Injectable)()
], NormalRoomStrategy);
//# sourceMappingURL=normal-room.strategy.js.map