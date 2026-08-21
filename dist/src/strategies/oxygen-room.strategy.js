"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OxygenRoomStrategy = void 0;
const common_1 = require("@nestjs/common");
const room_type_enum_1 = require("../common/enums/room-type.enum");
const resource_type_enum_1 = require("../common/enums/resource-type.enum");
let OxygenRoomStrategy = class OxygenRoomStrategy {
    getRoomType() {
        return room_type_enum_1.RoomType.OXYGEN;
    }
    getRequiredResources() {
        return [
            { resourceType: resource_type_enum_1.ResourceType.OXYGEN_CYLINDER, quantity: 2 },
            { resourceType: resource_type_enum_1.ResourceType.RECLINER_BED, quantity: 1 },
            { resourceType: resource_type_enum_1.ResourceType.NON_REBREATHER_MASK, quantity: 2 },
        ];
    }
};
exports.OxygenRoomStrategy = OxygenRoomStrategy;
exports.OxygenRoomStrategy = OxygenRoomStrategy = __decorate([
    (0, common_1.Injectable)()
], OxygenRoomStrategy);
//# sourceMappingURL=oxygen-room.strategy.js.map