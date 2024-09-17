import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChatModule } from './modules/chats/chat.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { MongooseModule } from '@nestjs/mongoose';
// import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { ChatsController } from './modules/chats/controllers/chats.controller';
import { UsersController } from './modules/users/controllers/users.controller';
import { UserModule } from './modules/users/user.module';

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 10,
      },
    ]),
    MongooseModule.forRoot('mongodb://0.0.0.0:27017/chat_app', {
      autoIndex: true,
    }),
    ConfigModule.forRoot(),
    ChatModule,
    AuthModule,
    UserModule,
  ],
  controllers: [AppController, ChatsController, UsersController],
  providers: [AppService],
})
export class AppModule {}
