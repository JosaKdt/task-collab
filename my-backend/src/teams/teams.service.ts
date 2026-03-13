import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Team } from './team.entity';
import { UsersService } from '../users/users.service';
import { User } from 'src/users/user.entity';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(Team)
    private teamRepo: Repository<Team>,
    private usersService: UsersService,
  ) {}

  async create(
    name: string,
    description?: string,
    memberIds: string[] = [],
  ): Promise<Team> {
    const members: User[] = [];
    for (const id of memberIds) {
      const u = await this.usersService.findById(id);
      if (u) members.push(u);
    }
    const team = this.teamRepo.create({ name, description, members });
    return this.teamRepo.save(team);
  }

  async findAll(): Promise<Team[]> {
    return this.teamRepo.find({ relations: ['members'] });
  }

  async findById(id: string): Promise<Team | null> {
    return this.teamRepo.findOne({ where: { id }, relations: ['members'] });
  }

  async update(id: string, attrs: Partial<Team>): Promise<Team> {
    await this.teamRepo.update(id, attrs);
    const t = await this.findById(id);
    if (!t) throw new NotFoundException('Team not found');
    return t;
  }

  async remove(id: string): Promise<void> {
    await this.teamRepo.delete(id);
  }
}
