import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { Project } from './projects/project.entity';
import { Task } from './tasks/task.entity';
import { Team } from './teams/team.entity';
import { Comment } from './comments/comment.entity';
import { FileAttachment } from './files/file.entity';
import { Notification } from './notifications/notification.entity';
import { ActivityLog } from './activity-log/activity.entity';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: Number(process.env.DATABASE_PORT) || 5432,
  username: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASS || 'azerty',
  database: process.env.DATABASE_NAME || 'task_collab',
  entities: [
    User,
    Project,
    Task,
    Team,
    Comment,
    FileAttachment,
    Notification,
    ActivityLog,
  ],
  synchronize: true, // dev only
  logging: false,
};
