import { Controller, Get } from '@nestjs/common';
import { ActivityLogService } from './activity-log.service';

@Controller('activity-log')
export class ActivityLogController {
  constructor(private readonly activityService: ActivityLogService) {}

  @Get()
  async getAll() {
    return this.activityService.findAll();
  }
}
