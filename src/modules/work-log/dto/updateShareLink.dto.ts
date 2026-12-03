import { PartialType } from '@nestjs/swagger';
import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { CreateShareLinkDto } from './createShareLink.dto';

/** Update a share link - all fields optional; only sent ones change. */
export class UpdateShareLinkDto extends PartialType(CreateShareLinkDto) {
  @ApiProperty({
    required: false,
    description: 'Enable/disable the link without deleting it',
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
