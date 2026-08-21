import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ResourceService {
  constructor(private prisma: PrismaService) {}

  // Returns all resources (beds, ventilators, masks, etc.) with stock levels
  getInventory() {
    return this.prisma.resource.findMany();
  }
}
