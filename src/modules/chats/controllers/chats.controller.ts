import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { ChatsService } from '../services/chat.service';
import { BaseQueryDto, BaseResponseDto } from '@app/global/base.dto';
import { JwtAuthGuard } from '@app/modules/auth/guards/jwt-auth.guard';
import { ChatRoom } from '@app/schemas/chat/room.schema';

@Controller('chats')
export class ChatsController {
  constructor(private readonly chatService: ChatsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(
    @Req() req: Request,
    @Query() query: BaseQueryDto,
  ): Promise<BaseResponseDto<ChatRoom[]>> {
    const { result, meta } = await this.chatService.list(query);
    return new BaseResponseDto(result, meta);
  }
}
