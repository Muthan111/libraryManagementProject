import { IsEnum } from 'class-validator';
import { Role } from './user.enum';
import { ApiProperty } from '@nestjs/swagger';
import { CreateMemberDto } from './createMember.dto';

export class CreateUserDto extends CreateMemberDto {
  @ApiProperty({ enum: Role })
  @IsEnum(Role)
  role: Role;
}
