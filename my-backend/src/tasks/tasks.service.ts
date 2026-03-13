/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from './task.entity';
import { UsersService } from '../users/users.service';
import { ProjectsService } from '../projects/projects.service';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
    private usersService: UsersService,
    private projectsService: ProjectsService,
  ) {}

  async create(creatorId: string, dto: any): Promise<Task> {
    const creator = await this.usersService.findById(creatorId);
    if (!creator) throw new NotFoundException('Creator not found');

    const task = this.taskRepo.create({
      title: dto.title,
      description: dto.description,
      priority: dto.priority ?? 3,
      dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
      creator,
    });

    if (dto.assigneeId) {
      const assignee = await this.usersService.findById(dto.assigneeId);
      if (assignee) task.assignee = assignee;
    }

    if (dto.projectId) {
      const project = await this.projectsService.findById(dto.projectId);
      if (project) task.project = project;
    }

    return this.taskRepo.save(task);
  }

  async findAll(): Promise<Task[]> {
    return this.taskRepo.find({
      relations: ['creator', 'assignee', 'project', 'comments', 'attachments'],
    });
  }

  async findById(id: string): Promise<Task | null> {
    return this.taskRepo.findOne({
      where: { id },
      relations: ['creator', 'assignee', 'project', 'comments', 'attachments'],
    });
  }

  async update(id: string, attrs: Partial<Task>): Promise<Task> {
    await this.taskRepo.update(id, attrs);
    const t = await this.findById(id);
    if (!t) throw new NotFoundException('Task not found');
    return t;
  }

  async changeStatus(id: string, status: TaskStatus): Promise<Task> {
    const task = await this.findById(id);
    if (!task) throw new NotFoundException('Task not found');
    task.status = status;
    return this.taskRepo.save(task);
  }

  async remove(id: string): Promise<void> {
    await this.taskRepo.delete(id);
  }

  async countTasks(): Promise<number> {
    return this.taskRepo.count();
  }

  // Correction ici
  async countByStatus(status: TaskStatus): Promise<number> {
    return this.taskRepo.count({ where: { status } });
  }

  async recentTasks(limit = 5) {
    return this.taskRepo.find({
      order: { createdAt: 'DESC' },
      take: limit,
      relations: ['creator', 'assignee', 'project'],
    });
  }
}
