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
exports.ReservationService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const room_strategy_factory_1 = require("./room-strategy.factory");
let ReservationService = class ReservationService {
    prisma;
    strategyFactory;
    constructor(prisma, strategyFactory) {
        this.prisma = prisma;
        this.strategyFactory = strategyFactory;
    }
    async reserveRoom(dto) {
        const strategy = this.strategyFactory.getStrategy(dto.roomType);
        const requiredResources = strategy.getRequiredResources();
        const room = await this.prisma.room.findUnique({ where: { type: dto.roomType } });
        if (!room || room.available === 0) {
            return {
                success: false,
                message: `Sorry, no ${dto.roomType} room could be reserved.`,
                availability: await this.getRoomAvailability(),
            };
        }
        const missing = await this.findMissingResources(requiredResources);
        if (missing.length > 0) {
            return {
                success: false,
                message: `Sorry, no ${dto.roomType} room could be reserved. Insufficient: ${missing.join(', ')}`,
                availability: await this.getRoomAvailability(),
            };
        }
        const patientId = await this.generatePatientId();
        await this.prisma.$transaction([
            this.prisma.patient.create({
                data: { patientId, name: dto.patientName },
            }),
            this.prisma.room.update({
                where: { type: dto.roomType },
                data: { available: { decrement: 1 } },
            }),
            ...requiredResources.map((req) => this.prisma.resource.update({
                where: { type: req.resourceType },
                data: { available: { decrement: req.quantity } },
            })),
        ]);
        const patient = await this.prisma.patient.findUnique({ where: { patientId } });
        await this.prisma.reservation.create({
            data: { patientId: patient.id, roomType: dto.roomType, status: client_1.ReservationStatus.ACTIVE },
        });
        const resourceSummary = requiredResources
            .map((r) => `${r.quantity}x ${r.resourceType.replace(/_/g, ' ').toLowerCase()}`)
            .join(' + ');
        return {
            success: true,
            patientId,
            message: `${dto.roomType} room (${resourceSummary}) reserved for ${dto.patientName}.`,
            availability: await this.getRoomAvailability(),
        };
    }
    async dischargePatient(reservationId) {
        const reservation = await this.prisma.reservation.findFirst({
            where: { id: reservationId, status: client_1.ReservationStatus.ACTIVE },
            include: { patient: true },
        });
        if (!reservation) {
            throw new common_1.NotFoundException(`Active reservation ${reservationId} not found`);
        }
        const strategy = this.strategyFactory.getStrategy(reservation.roomType);
        const resources = strategy.getRequiredResources();
        await this.prisma.$transaction([
            this.prisma.room.update({
                where: { type: reservation.roomType },
                data: { available: { increment: 1 } },
            }),
            ...resources.map((req) => this.prisma.resource.update({
                where: { type: req.resourceType },
                data: { available: { increment: req.quantity } },
            })),
            this.prisma.reservation.update({
                where: { id: reservation.id },
                data: { status: client_1.ReservationStatus.DISCHARGED, dischargedAt: new Date() },
            }),
        ]);
        return {
            success: true,
            message: `Patient ${reservation.patient.patientId} discharged. Resources released.`,
            availability: await this.getRoomAvailability(),
        };
    }
    findAll() {
        return this.prisma.reservation.findMany({
            include: { patient: true },
            orderBy: { admittedAt: 'desc' },
        });
    }
    async findOne(id) {
        const reservation = await this.prisma.reservation.findUnique({
            where: { id },
            include: { patient: true },
        });
        if (!reservation)
            throw new common_1.NotFoundException(`Reservation ${id} not found`);
        return reservation;
    }
    async findMissingResources(requirements) {
        const missing = [];
        for (const req of requirements) {
            const resource = await this.prisma.resource.findUnique({ where: { type: req.resourceType } });
            if (!resource || resource.available < req.quantity) {
                const has = resource?.available ?? 0;
                missing.push(`${req.resourceType} (need ${req.quantity}, have ${has})`);
            }
        }
        return missing;
    }
    async getRoomAvailability() {
        const rooms = await this.prisma.room.findMany();
        return rooms.map((r) => ({ type: r.type, available: r.available, total: r.total }));
    }
    async generatePatientId() {
        const count = await this.prisma.patient.count();
        return `P${String(count + 1).padStart(3, '0')}`;
    }
};
exports.ReservationService = ReservationService;
exports.ReservationService = ReservationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        room_strategy_factory_1.RoomStrategyFactory])
], ReservationService);
//# sourceMappingURL=reservation.service.js.map