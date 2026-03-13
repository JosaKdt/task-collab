import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Project } from '../projects/project.entity';
import { Comment } from '../comments/comment.entity';
import { FileAttachment } from '../files/file.entity';

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
  BLOCKED = 'BLOCKED',
}

@Entity({ name: 'tasks' })
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'enum', enum: TaskStatus, default: TaskStatus.TODO })
  status: TaskStatus;

  @Column({ default: 3 })
  priority: number;

  @Column({ type: 'timestamptz', nullable: true })
  dueDate?: Date;

  @ManyToOne(() => User, (u) => u.tasksOwned, { nullable: false })
  creator: User;

  @ManyToOne(() => User, (u) => u.tasksAssigned, { nullable: true })
  assignee?: User;

  @ManyToOne(() => Project, (p) => p.tasks, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  project?: Project;

  @OneToMany(() => Comment, (c: Comment) => c.task)
  comments: Comment[];

  @OneToMany(() => FileAttachment, (f) => f.task)
  attachments: FileAttachment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
