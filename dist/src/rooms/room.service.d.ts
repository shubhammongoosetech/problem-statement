import { PrismaService } from '../prisma/prisma.service';
export declare class RoomService {
    private prisma;
    constructor(prisma: PrismaService);
    getAvailability(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        type: import("../generated/prisma/enums").RoomType;
        total: number;
        available: number;
        updatedAt: Date;
    }[]>;
}
