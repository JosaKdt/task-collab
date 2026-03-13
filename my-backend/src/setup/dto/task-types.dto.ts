// src/setup/dto/task-types.dto.ts
import { IsArray, ArrayNotEmpty, IsString } from 'class-validator';

export class TaskTypesDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  types: string[];
}
