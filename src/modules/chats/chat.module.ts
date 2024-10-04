import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway';
import { JwtModule } from '@nestjs/jwt';
import { ChatsController } from './controllers/chats.controller';
import { ChatsService } from './services/chat.service';
import { Chat, ChatSchema } from '@app/schemas/chat/chat.schema';
import { ChatRoom, ChatRoomSchema } from '@app/schemas/chat/room.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Chat.name, schema: ChatSchema },
      { name: ChatRoom.name, schema: ChatRoomSchema },
    ]),
    JwtModule.register({
      secret: 'SUPER_SECRET_CODE',
      signOptions: { expiresIn: '60m' },
    }),
  ],
  controllers: [ChatsController],
  providers: [ChatGateway, ChatsService],
})
export class ChatModule {}
