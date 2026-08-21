import { Injectable, NotFoundException } from '@nestjs/common';
import { ReservationStatus, RoomType } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ReserveRoomDto } from './dto/reserve-room.dto';
import { RoomStrategyFactory } from './room-strategy.factory';
import { ResourceRequirement } from '../common/interfaces/room-strategy.interface';

@Injectable()
export class ReservationService {
  constructor(
    private prisma: PrismaService,
    private strategyFactory: RoomStrategyFactory,
  ) { }

  // ─── Reserve a room ──────────────────────────────────────────────────────────
  async reserveRoom(dto: ReserveRoomDto) {
    // Step 1 — Get the resource requirements for this room type (Strategy pattern)
    const strategy = this.strategyFactory.getStrategy(dto.roomType);
    const requiredResources = strategy.getRequiredResources();

    // Step 2 — Check room availability
    const room = await this.prisma.room.findUnique({ where: { type: dto.roomType } });
    if (!room || room.available === 0) {
      return {
        success: false,
        message: `Sorry, no ${dto.roomType} room could be reserved.`,
        availability: await this.getRoomAvailability(),
      };
    }

    // Step 3 — Check every required resource has enough stock
    const missing = await this.findMissingResources(requiredResources);
    if (missing.length > 0) {
      return {
        success: false,
        message: `Sorry, no ${dto.roomType} room could be reserved. Insufficient: ${missing.join(', ')}`,
        availability: await this.getRoomAvailability(),
      };
    }

    // Step 4 — All good. Run everything inside a transaction so it's
    // all-or-nothing (no half-reserved state if something fails mid-way).
    const patientId = await this.generatePatientId();

    await this.prisma.$transaction([
      // Create the new patient record
      this.prisma.patient.create({
        data: { patientId, name: dto.patientName },
      }),

      // Decrement the room count
      this.prisma.room.update({
        where: { type: dto.roomType },
        data: { available: { decrement: 1 } },
      }),

      // Decrement each required resource
      ...requiredResources.map((req) =>
        this.prisma.resource.update({
          where: { type: req.resourceType },
          data: { available: { decrement: req.quantity } },
        }),
      ),
    ]);

    // Create the reservation (needs the patient id, so done after the transaction)
    const patient = await this.prisma.patient.findUnique({ where: { patientId } });
    await this.prisma.reservation.create({
      data: { patientId: patient!.id, roomType: dto.roomType, status: ReservationStatus.ACTIVE },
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

  // ─── Discharge a patient ─────────────────────────────────────────────────────

  async dischargePatient(reservationId: string) {
    const reservation = await this.prisma.reservation.findFirst({
      where: { id: reservationId, status: ReservationStatus.ACTIVE },
      include: { patient: true },
    });

    if (!reservation) {
      throw new NotFoundException(`Active reservation ${reservationId} not found`);
    }

    const strategy = this.strategyFactory.getStrategy(reservation.roomType as RoomType);
    const resources = strategy.getRequiredResources();

    // Release everything atomically
    await this.prisma.$transaction([
      // Free the room slot
      this.prisma.room.update({
        where: { type: reservation.roomType },
        data: { available: { increment: 1 } },
      }),

      // Return each resource to stock
      ...resources.map((req) =>
        this.prisma.resource.update({
          where: { type: req.resourceType },
          data: { available: { increment: req.quantity } },
        }),
      ),

      // Mark reservation as discharged
      this.prisma.reservation.update({
        where: { id: reservation.id },
        data: { status: ReservationStatus.DISCHARGED, dischargedAt: new Date() },
      }),
    ]);

    return {
      success: true,
      message: `Patient ${reservation.patient.patientId} discharged. Resources released.`,
      availability: await this.getRoomAvailability(),
    };
  }

  // ─── Read operations ─────────────────────────────────────────────────────────

  findAll() {
    return this.prisma.reservation.findMany({
      include: { patient: true },
      orderBy: { admittedAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const reservation = await this.prisma.reservation.findUnique({
      where: { id },
      include: { patient: true },
    });
    if (!reservation) throw new NotFoundException(`Reservation ${id} not found`);
    return reservation;
  }

  // ─── Private helpers ─────────────────────────────────────────────────────────

  // Returns the names of any resources that don't have enough stock
  private async findMissingResources(requirements: ResourceRequirement[]): Promise<string[]> {
    const missing: string[] = [];
    for (const req of requirements) {
      const resource = await this.prisma.resource.findUnique({ where: { type: req.resourceType } });
      if (!resource || resource.available < req.quantity) {
        const has = resource?.available ?? 0;
        missing.push(`${req.resourceType} (need ${req.quantity}, have ${has})`);
      }
    }
    return missing;
  }

  // Returns a snapshot of all room types with their availability
  private async getRoomAvailability() {
    const rooms = await this.prisma.room.findMany();
    return rooms.map((r) => ({ type: r.type, available: r.available, total: r.total }));
  }

  // Generates patient IDs like P001, P002, P003…
  private async generatePatientId(): Promise<string> {
    const count = await this.prisma.patient.count();
    return `P${String(count + 1).padStart(3, '0')}`;
  }
}
