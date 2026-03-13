// src/setup/setup.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from '../projects/project.entity';
import { Repository, DataSource, In } from 'typeorm';
import { User } from '../users/user.entity';

@Injectable()
export class SetupService {
  constructor(
    @InjectRepository(Project) private projRepo: Repository<Project>,
    @InjectRepository(User) private userRepo: Repository<User>,
    private dataSource: DataSource,
  ) {}

  async createProject(userId: string, name: string, description?: string) {
    // transaction to create project and add member
    return await this.dataSource.transaction(async (manager) => {
      const project = manager.create(Project, { name, description });
      const saved = await manager.save(project);

      // project_members join table uses relation on entities - using query builder:
      await manager
        .createQueryBuilder()
        .relation(Project, 'members')
        .of(saved)
        .add(userId);

      return saved;
    });
  }

  async addTaskTypes(projectId: string, types: string[]) {
    // store as metadata (simple) - you likely have a table for task types; implement accordingly
    // For demonstration, we add a JSONB column or a separate table in real app. Here: update project.description append (example)
    const project = await this.projRepo.findOne({ where: { id: projectId } });
    if (!project) throw new NotFoundException('Project not found');
    // In production, save to task_types table; here we append to description
    project.description = `${project.description || ''}\n\nTask Types: ${types.join(', ')}`;
    return this.projRepo.save(project);
  }

  async addStatuses(projectId: string, statuses: string[]) {
    const project = await this.projRepo.findOne({ where: { id: projectId } });
    if (!project) throw new NotFoundException('Project not found');
    project.description = `${project.description || ''}\n\nStatuses: ${statuses.join(', ')}`;
    return this.projRepo.save(project);
  }

  async updateView(projectId: string, view: string) {
    const project = await this.projRepo.findOne({ where: { id: projectId } });
    if (!project) throw new NotFoundException('Project not found');
    // add view property if you have; else store in description for demo
    project.description = `${project.description || ''}\n\nDefault view: ${view}`;
    return this.projRepo.save(project);
  }

  async inviteMembers(projectId: string, emails: string[]) {
    // Simple logic: find users by email and add to project members; for non-existing, you may create "invitations"
    const project = await this.projRepo.findOne({
      where: { id: projectId },
      relations: ['members'],
    });
    if (!project) throw new NotFoundException('Project not found');

    const users = await this.userRepo.find({ where: { email: In(emails) } });
    if (users.length) {
      await this.dataSource
        .createQueryBuilder()
        .relation(Project, 'members')
        .of(project)
        .add(users.map((u) => u.id));
    }
    return { added: users.map((u) => u.email) };
  }
}
