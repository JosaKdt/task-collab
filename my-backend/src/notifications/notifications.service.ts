import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './notification.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private readonly repo: Repository<Notification>,
    private usersService: UsersService,
  ) {}

  async createForUser(userId: string, type: string, payload: any) {
    const user = await this.usersService.findById(userId);
    if (!user) return null;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const n = this.repo.create({ user, type, payload });
    return this.repo.save(n);
  }

  async findForUser(userId: string) {
    return this.repo.find({
      where: { user: { id: userId } },
      order: { createdAt: 'DESC' },
    });
  }

  async markRead(id: string) {
    await this.repo.update(id, { read: true });
    return this.repo.findOne({ where: { id } });
  }
}
