import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,
  ) {}

  async create(
    fullname: string,
    email: string,
    password: string,
    userRole: UserRole = UserRole.USER,
  ): Promise<User> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const hashed = await bcrypt.hash(password, 10);

    const user = this.usersRepo.create({
      fullname,
      email,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      password: hashed,
      role: userRole,
    });

    return await this.usersRepo.save({ ...user });
  }

  async findAll(): Promise<User[]> {
    return this.usersRepo.find();
  }

  async findById(id: string): Promise<User | null> {
    return this.usersRepo.findOne({ where: { id } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepo.findOne({ where: { email } });
  }

  async update(id: string, attrs: Partial<User>): Promise<User> {
    await this.usersRepo.update(id, attrs);
    const user = await this.findById(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async remove(id: string): Promise<void> {
    await this.usersRepo.delete(id);
  }
}
