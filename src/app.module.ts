import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';
import { RoomModule } from './rooms/room.module';
import { ResourceModule } from './resources/resource.module';
import { ReservationModule } from './reservations/reservation.module';
import { seed } from './database/seeder';

@Module({
  imports: [
    // Load .env variables globally
    ConfigModule.forRoot({ isGlobal: true }),

    // Prisma replaces TypeOrmModule.forRootAsync — just one module to import
    PrismaModule,

    // Feature modules
    RoomModule,
    ResourceModule,
    ReservationModule,
  ],
})
export class AppModule implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  // Seed rooms and resources on startup (only inserts if they don't exist yet)
  async onModuleInit() {
    await seed(this.prisma);
    console.log('Hospital system ready.');
  }
}
