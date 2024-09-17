import { User } from '@app/schemas/user/user.schema';
import { Controller, Get, Query } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { BaseQueryDto, BaseResponseDto } from '@app/global/dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async list(@Query() query: BaseQueryDto): Promise<BaseResponseDto<User[]>> {
    return this.usersService.list(query);
  }
}
