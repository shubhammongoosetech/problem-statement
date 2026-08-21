import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ResourceService } from './resource.service';

@ApiTags('Resources')
@Controller('resources')
export class ResourceController {
  constructor(private readonly service: ResourceService) {}

  @Get()
  @ApiOperation({ summary: 'Get current resource inventory' })
  getInventory() {
    return this.service.getInventory();
  }
}
