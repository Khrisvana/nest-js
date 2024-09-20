import { BaseService } from '@app/global/base.service';
import { Friend } from '@app/schemas/user/friend.schema';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UpdateFriendDto } from '../dto/friend.dto';

@Injectable()
export class FriendsService extends BaseService<Friend> {
  constructor(@InjectModel(Friend.name) private friendModel: Model<Friend>) {
    super(friendModel);
  }

  filter(args: any): { [P in keyof Friend]?: any } {
    const filters = {};

    if (args.search) {
      filters['name'] = new RegExp(args.search, 'i');
      filters['username'] = new RegExp(args.search, 'i');
    }

    return filters;
  }

  async update(
    id: string,
    updateDto: UpdateFriendDto,
    user: any,
  ): Promise<Friend> {
    const friend = await this.friendModel.findOne({ id: id });

    if (!friend) {
      throw new NotFoundException(`Not Found`);
    }

    if (friend.userA === user.id) {
      friend.nicknameB = updateDto.nickname;
    }

    const result = await friend.save();

    return result;
  }
}
