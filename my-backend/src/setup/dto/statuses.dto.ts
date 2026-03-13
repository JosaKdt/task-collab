// src/setup/dto/statuses.dto.ts
import { IsArray, ArrayNotEmpty, IsString } from 'class-validator';

export class StatusesDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  statuses: string[];
}
