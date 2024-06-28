import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './entities/task.entity';
import { Repository } from 'typeorm';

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
}
