// src/setup/dto/invite.dto.ts
import { IsArray, ArrayNotEmpty, IsEmail } from 'class-validator';

export class InviteDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsEmail({}, { each: true })
  emails: string[];
}
