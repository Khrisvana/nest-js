import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway';
import { JwtModule } from '@nestjs/jwt';
import { ChatsController } from './controllers/chats.controller';

@Module({
  imports: [
    JwtModule.register({
      secret: 'SUPER_SECRET_CODE',
      signOptions: { expiresIn: '60m' },
    }),
  ],
  controllers: [ChatsController],
  providers: [ChatGateway],
})
export class ChatModule {}
