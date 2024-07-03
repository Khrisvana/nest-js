import { IsNotNullOrEmpty } from '@app/validators/is-not-null-or-empty';
import { IsString, IsNotEmpty, IsBoolean } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsBoolean()
  is_finished: boolean;
}

export class UpdateTaskDto {
  @IsNotNullOrEmpty()
  name: string;

  @IsBoolean()
  is_finished: boolean;
}
