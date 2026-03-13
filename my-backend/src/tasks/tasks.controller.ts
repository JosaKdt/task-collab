import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/role.enum';
import { CreateTaskDto } from './dto/create-task.dto';
import { TaskStatus } from './task.entity';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  // Création d'une tâche → tout utilisateur authentifié
  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@Request() req, @Body() dto: CreateTaskDto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const userId = req.user?.sub || req.user?.id;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.tasksService.create(userId, dto);
  }

  // Liste des tâches → accessible à tous les utilisateurs authentifiés
  @Get()
  @UseGuards(AuthGuard('jwt'))
  findAll() {
    return this.tasksService.findAll();
  }

  // Détails d'une tâche → accessible à tous les utilisateurs authentifiés
  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  findOne(@Param('id') id: string) {
    return this.tasksService.findById(id);
  }

  // Mise à jour d'une tâche → uniquement admin et manager
  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  update(@Param('id') id: string, @Body() body: Partial<any>) {
    return this.tasksService.update(id, body);
  }

  // Changement du statut → uniquement admin et manager
  @Patch(':id/status')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  changeStatus(@Param('id') id: string, @Body('status') status: TaskStatus) {
    return this.tasksService.changeStatus(id, status);
  }

  // Suppression d'une tâche → uniquement admin
  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.tasksService.remove(id);
  }
}
