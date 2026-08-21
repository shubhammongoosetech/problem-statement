import { ReservationStatus, RoomType } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ReserveRoomDto } from './dto/reserve-room.dto';
import { RoomStrategyFactory } from './room-strategy.factory';
export declare class ReservationService {
    private prisma;
    private strategyFactory;
    constructor(prisma: PrismaService, strategyFactory: RoomStrategyFactory);
    reserveRoom(dto: ReserveRoomDto): Promise<{
        success: boolean;
        message: string;
        availability: {
            type: RoomType;
            available: number;
            total: number;
        }[];
        patientId?: undefined;
    } | {
        success: boolean;
        patientId: string;
        message: string;
        availability: {
            type: RoomType;
            available: number;
            total: number;
        }[];
    }>;
    dischargePatient(reservationId: string): Promise<{
        success: boolean;
        message: string;
        availability: {
            type: RoomType;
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
        roomType: RoomType;
        status: ReservationStatus;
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
        roomType: RoomType;
        status: ReservationStatus;
        admittedAt: Date;
        dischargedAt: Date | null;
    }>;
    private findMissingResources;
    private getRoomAvailability;
    private generatePatientId;
}
