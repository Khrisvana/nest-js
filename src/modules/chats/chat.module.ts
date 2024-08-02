import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      secret: 'SUPER_SECRET_CODE',
      signOptions: { expiresIn: '60m' },
    }),
  ],
  controllers: [],
  providers: [ChatGateway],
})
export class ChatModule {}
