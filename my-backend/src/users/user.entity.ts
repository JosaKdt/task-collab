import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Task } from '../tasks/task.entity';
import { Comment } from '../comments/comment.entity';
import { Project } from '../projects/project.entity';
import { Team } from '../teams/team.entity';

export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  USER = 'user',
  GUEST = 'guest',
}

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  fullname: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  avatarUrl?: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @OneToMany(() => Task, (task) => task.creator)
  tasksOwned: Task[];

  @OneToMany(() => Task, (task) => task.assignee)
  tasksAssigned: Task[];

  @OneToMany(() => Comment, (c) => c.author)
  comments: Comment[];

  @ManyToMany(() => Project, (p) => p.members)
  @JoinTable({ name: 'project_members' })
  projects: Project[];

  @ManyToMany(() => Team, (t) => t.members)
  @JoinTable({ name: 'team_members' })
  teams: Team[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
