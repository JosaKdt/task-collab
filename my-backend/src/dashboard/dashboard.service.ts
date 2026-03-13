/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectsService } from '../projects/projects.service';
import { Task, TaskStatus } from '../tasks/task.entity';
import { User } from '../users/user.entity';

@Injectable()
export class DashboardService {
  constructor(
    private projectsService: ProjectsService,
    @InjectRepository(Task) private taskRepo: Repository<Task>,
    @InjectRepository(User) private userRepo: Repository<User>,
  ) {}

  async getSummary() {
    const totalProjects = (await this.projectsService.findAll()).length;
    const totalTasks = await this.taskRepo.count();
    const totalUsers = await this.userRepo.count();
    const completedTasks = await this.taskRepo.count({ where: { status: TaskStatus.DONE } });

    return { totalProjects, totalTasks, totalUsers, completedTasks };
  }

  async getTasksByStatus() {
    const statuses = Object.values(TaskStatus);
    const result: Record<string, number> = {};
    for (const s of statuses) {
      result[s] = await this.taskRepo.count({ where: { status: s } });
    }
    return result;
  }

  async getRecentTasks(limit = 5) {
    return this.taskRepo.find({
      order: { createdAt: 'DESC' },
      take: limit,
      relations: ['creator', 'assignee', 'project'],
    });
  }

  async getRecentProjects(limit = 5) {
    const projects = await this.projectsService.findAll();
    return projects
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }
}
