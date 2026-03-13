import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './comment.entity';
import { UsersService } from '../users/users.service';
import { TasksService } from '../tasks/tasks.service';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private commentRepo: Repository<Comment>,
    private usersService: UsersService,
    private tasksService: TasksService,
  ) {}

  async create(
    authorId: string,
    taskId: string,
    content: string,
  ): Promise<Comment> {
    const author = await this.usersService.findById(authorId);
    if (!author) throw new NotFoundException('Author not found');
    const task = await this.tasksService.findById(taskId);
    if (!task) throw new NotFoundException('Task not found');

    const comment = this.commentRepo.create({ content, author, task });
    return this.commentRepo.save(comment);
  }

  async findByTask(taskId: string): Promise<Comment[]> {
    return this.commentRepo.find({
      where: { task: { id: taskId } },
      relations: ['author'],
    });
  }

  async remove(id: string): Promise<void> {
    await this.commentRepo.delete(id);
  }
}
