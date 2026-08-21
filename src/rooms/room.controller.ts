import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { RoomService } from './room.service';

@ApiTags('Rooms')
@Controller('rooms')
export class RoomController {
  constructor(private readonly service: RoomService) {}

  @Get('availability')
  @ApiOperation({ summary: 'Get current room availability' })
  getAvailability() {
    return this.service.getAvailability();
  }
}
