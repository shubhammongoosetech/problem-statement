import { PrismaService } from '../prisma/prisma.service';
export declare class ResourceService {
    private prisma;
    constructor(prisma: PrismaService);
    getInventory(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        type: import("../generated/prisma/enums").ResourceType;
        total: number;
        available: number;
        updatedAt: Date;
        name: string;
    }[]>;
}
