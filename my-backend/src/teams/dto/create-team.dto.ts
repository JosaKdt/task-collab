import { IsNotEmpty, IsOptional, IsArray } from 'class-validator';

export class CreateTeamDto {
  @IsNotEmpty()
  name: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  @IsArray()
  members?: string[]; // user ids
}
