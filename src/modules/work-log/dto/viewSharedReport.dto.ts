import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';

export class ViewSharedReportDto {
  @ApiProperty({
    required: false,
    minimum: 1,
    maximum: 12,
    description:
      'Month (1-12) to view. Required when the share was created without a fixed month; ignored otherwise.',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(12)
  month?: number;
}
