import { ReservationService } from './reservation.service';
import { ReserveRoomDto } from './dto/reserve-room.dto';
export declare class ReservationController {
    private readonly service;
    constructor(service: ReservationService);
    reserve(dto: ReserveRoomDto): Promise<{
        success: boolean;
        message: string;
        availability: {
            type: import("../generated/prisma/enums").RoomType;
            available: number;
            total: number;
        }[];
        patientId?: undefined;
    } | {
        success: boolean;
        patientId: string;
        message: string;
        availability: {
            type: import("../generated/prisma/enums").RoomType;
            available: number;
            total: number;
        }[];
    }>;
    discharge(id: string): Promise<{
        success: boolean;
        message: string;
        availability: {
            type: import("../generated/prisma/enums").RoomType;
            available: number;
            total: number;
        }[];
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        patient: {
            id: string;
            name: string;
            patientId: string;
            createdAt: Date;
        };
    } & {
        id: string;
        patientId: string;
        roomType: import("../generated/prisma/enums").RoomType;
        status: import("../generated/prisma/enums").ReservationStatus;
        admittedAt: Date;
        dischargedAt: Date | null;
    })[]>;
    findOne(id: string): Promise<{
        patient: {
            id: string;
            name: string;
            patientId: string;
            createdAt: Date;
        };
    } & {
        id: string;
        patientId: string;
        roomType: import("../generated/prisma/enums").RoomType;
        status: import("../generated/prisma/enums").ReservationStatus;
        admittedAt: Date;
        dischargedAt: Date | null;
    }>;
}
