import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLog } from './activity.entity';

@Injectable()
export class ActivityLogService {
  constructor(
    @InjectRepository(ActivityLog)
    private readonly activityRepo: Repository<ActivityLog>,
  ) {}

  async log(userId: number, action: string, details?: string) {
    const log = this.activityRepo.create({ userId, action, details });
    return this.activityRepo.save(log);
  }

  async findAll() {
    return this.activityRepo.find();
  }
}
