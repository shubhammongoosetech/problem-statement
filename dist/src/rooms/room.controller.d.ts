import { RoomService } from './room.service';
export declare class RoomController {
    private readonly service;
    constructor(service: RoomService);
    getAvailability(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        type: import("../generated/prisma/enums").RoomType;
        total: number;
        available: number;
        updatedAt: Date;
    }[]>;
}
