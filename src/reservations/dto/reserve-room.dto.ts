import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString, IsNotEmpty } from 'class-validator';
import { RoomType } from '../../common/enums/room-type.enum';

export class ReserveRoomDto {
  @ApiProperty({
    enum: RoomType,
    example: RoomType.ICU,
    description: 'Type of room to reserve',
  })
  @IsEnum(RoomType)
  roomType: RoomType;

  @ApiProperty({ example: 'John Doe', description: 'Patient name' })
  @IsString()
  @IsNotEmpty()
  patientName: string;
}
