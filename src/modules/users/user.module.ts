import { User, UserSchema } from '@app/schemas/user/user.schema';
import { Module } from '@nestjs/common';
import { UsersService } from './services/users.service';
import { UsersController } from './controllers/users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Friend, FriendSchema } from '@app/schemas/user/friend.schema';
import { FriendsService } from './services/friends.service';
import { FriendsController } from './controllers/friends.controller';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Friend.name, schema: FriendSchema },
    ]),
    JwtModule.register({
      secret: 'SUPER_SECRET_CODE',
      signOptions: { expiresIn: '60m' },
    }),
  ],
  providers: [UsersService, FriendsService],
  exports: [UsersService, FriendsService],
  controllers: [UsersController, FriendsController],
})
export class UserModule {}
