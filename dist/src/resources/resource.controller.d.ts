import { ResourceService } from './resource.service';
export declare class ResourceController {
    private readonly service;
    constructor(service: ResourceService);
    getInventory(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        type: import("../generated/prisma/enums").ResourceType;
        total: number;
        available: number;
        updatedAt: Date;
        name: string;
    }[]>;
}
