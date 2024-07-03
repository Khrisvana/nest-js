import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from '../../entities/task/task.entity';
import { Repository } from 'typeorm';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepositiory: Repository<Task>,
  ) {}

  getInfo(): string {
    return 'this is ingfo';
  }

  findAll(): Promise<Task[]> {
    return this.taskRepositiory.find();
  }

  create(dto: CreateTaskDto): Promise<Task> {
    const task = this.taskRepositiory.create(dto);
    return this.taskRepositiory.save(task);
  }

  async update(id: number, dto: UpdateTaskDto): Promise<Task> {
    await this.taskRepositiory.update(id, dto);
    return this.taskRepositiory.findOneBy({ id });
  }
}
