import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Task } from '../tasks/task.entity';
import { User } from '../users/user.entity';

@Entity({ name: 'files' })
export class FileAttachment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  filename: string;

  @Column()
  url: string;

  @Column()
  mimetype: string;

  @Column()
  size: number;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  @ManyToOne(() => Task, (t) => t.attachments, { onDelete: 'CASCADE' })
  task: Task;

  @ManyToOne(() => User, { nullable: true })
  uploadedBy?: User;

  @CreateDateColumn()
  createdAt: Date;
}
