import { Controller, Post, Delete, Get, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { ReservationService } from './reservation.service';
import { ReserveRoomDto } from './dto/reserve-room.dto';

@ApiTags('Reservations')
@Controller('reservations')
export class ReservationController {
  constructor(private readonly service: ReservationService) {}

  @Post()
  @ApiOperation({ summary: 'Reserve a room for a patient' })
  reserve(@Body() dto: ReserveRoomDto) {
    return this.service.reserveRoom(dto);
  }

  @Delete(':id/discharge')
  @ApiOperation({ summary: 'Discharge patient and release resources' })
  @ApiParam({ name: 'id', description: 'Reservation ID' })
  discharge(@Param('id') id: string) {
    return this.service.dischargePatient(id);
  }

  @Get()
  @ApiOperation({ summary: 'List all reservations' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get reservation by ID' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
