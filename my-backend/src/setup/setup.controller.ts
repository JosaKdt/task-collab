// src/setup/setup.controller.ts
import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Param,
  Patch,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SetupService } from './setup.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { TaskTypesDto } from './dto/task-types.dto';
import { StatusesDto } from './dto/statuses.dto';
import { InviteDto } from './dto/invite.dto';

@UseGuards(AuthGuard('jwt'))
@Controller('setup')
export class SetupController {
  constructor(private readonly svc: SetupService) {}

  @Post('project')
  async createProject(@Request() req, @Body() dto: CreateProjectDto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const userId = req.user?.sub || req.user?.id || req.user?.id;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.svc.createProject(userId, dto.name, dto.description);
  }

  @Post('project/:id/task-types')
  addTaskTypes(@Param('id') id: string, @Body() dto: TaskTypesDto) {
    return this.svc.addTaskTypes(id, dto.types);
  }

  @Post('project/:id/statuses')
  addStatuses(@Param('id') id: string, @Body() dto: StatusesDto) {
    // eslint-disable-next-line prettier/prettier
   return this.svc.addStatuses(id, dto.statuses);
  }

  @Patch('project/:id/view')
  updateView(@Param('id') id: string, @Body() body: { view: string }) {
    return this.svc.updateView(id, body.view);
  }

  @Post('project/:id/invite')
  invite(@Param('id') id: string, @Body() dto: InviteDto) {
    return this.svc.inviteMembers(id, dto.emails);
  }
}
