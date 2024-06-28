import { Controller, Get } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';

@Controller('tasks')
export class TasksController {
  constructor(private readonly taskService: TasksService) {}

  @Get()
  list(): Promise<Task[]> {
    return this.taskService.findAll();
  }
}
