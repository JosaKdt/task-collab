import {
  Controller,
  Get,
  UseGuards,
  Request,
  Patch,
  Param,
} from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('notifications')
export class NotificationsController {
  constructor(private notificationsService: NotificationsService) {}

  @Get()
  @UseGuards(AuthGuard('jwt'))
  async myNotifications(@Request() req) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const userId = req.user?.id || req.user?.sub;
    return this.notificationsService.findForUser(userId);
  }

  @Patch(':id/read')
  @UseGuards(AuthGuard('jwt'))
  markRead(@Param('id') id: string) {
    return this.notificationsService.markRead(id);
  }
}
