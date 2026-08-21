import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RoomService {
  constructor(private prisma: PrismaService) {}

  // Returns all rooms with their current availability numbers
  getAvailability() {
    return this.prisma.room.findMany();
  }
}
