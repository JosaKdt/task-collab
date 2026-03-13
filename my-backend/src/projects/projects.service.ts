import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './project.entity';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectRepo: Repository<Project>,
    private usersService: UsersService,
  ) {}

  async create(
    name: string,
    description?: string,
    memberIds: string[] = [],
  ): Promise<Project> {
    const members: User[] = [];
    for (const id of memberIds) {
      const u = await this.usersService.findById(id);
      if (u) members.push(u);
    }
    const project = this.projectRepo.create({ name, description, members });
    return this.projectRepo.save(project);
  }

  async findAll(): Promise<Project[]> {
    return this.projectRepo.find({ relations: ['members', 'tasks'] });
  }

  async findById(id: string): Promise<Project | null> {
    return this.projectRepo.findOne({
      where: { id },
      relations: ['members', 'tasks'],
    });
  }

  async update(id: string, attrs: Partial<Project>): Promise<Project> {
    await this.projectRepo.update(id, attrs);
    const p = await this.findById(id);
    if (!p) throw new NotFoundException('Project not found');
    return p;
  }

  async remove(id: string): Promise<void> {
    await this.projectRepo.delete(id);
  }

  // ---------------------------
  // 🔥 MÉTHODES AJOUTÉES
  // ---------------------------

  // 👉 Pour le dashboard : compter tous les projets
  async countProjects(): Promise<number> {
    return this.projectRepo.count();
  }

  // 👉 Pour le dashboard : liste des 5 projets les plus récents
  async getRecentProjects(): Promise<Project[]> {
    return this.projectRepo.find({
      order: { createdAt: 'DESC' },
      take: 5,
      relations: ['members'],
    });
  }
}
