import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
@UseGuards(AuthGuard('jwt'))
export class DashboardController {
  constructor(private dashboardService: DashboardService) {}

  @Get('summary')
  getSummary() {
    return this.dashboardService.getSummary();
  }

  @Get('tasks-by-status')
  getTasksByStatus() {
    return this.dashboardService.getTasksByStatus();
  }

  @Get('recent-tasks')
  getRecentTasks() {
    return this.dashboardService.getRecentTasks();
  }

  @Get('recent-projects')
  getRecentProjects() {
    return this.dashboardService.getRecentProjects();
  }
}
