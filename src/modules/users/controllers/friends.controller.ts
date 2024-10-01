import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { FriendsService } from '../services/friends.service';
import { BaseQueryDto, BaseResponseDto } from '@app/global/base.dto';
import { Friend } from '@app/schemas/user/friend.schema';
import { CreateFriendDto, UpdateFriendDto } from '../dto/friend.dto';
import { Request } from 'express';
import { JwtAuthGuard } from '@app/modules/auth/guards/jwt-auth.guard';

@Controller('users/my/friends')
export class FriendsController {
  constructor(private readonly friendService: FriendsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(
    @Req() req: Request,
    @Query() query: BaseQueryDto,
  ): Promise<BaseResponseDto<Friend[]>> {
    const { result, meta } = await this.friendService.list(query);
    return new BaseResponseDto(result, meta);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Req() req: Request, @Body() dto: CreateFriendDto) {
    const result = await this.friendService.create(dto, req.user);
    return new BaseResponseDto(result);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(
    @Req() req: Request,
    @Param('id') id: string,
    @Body() dto: UpdateFriendDto,
  ) {
    const result = await this.friendService.update(id, dto, req.user);
    return new BaseResponseDto(result);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(
    @Req() req: Request,
    @Param('id') id: string,
  ): Promise<BaseResponseDto<object>> {
    await this.friendService.delete(id);
    return new BaseResponseDto({});
  }
}
