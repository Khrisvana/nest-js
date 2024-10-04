import { BaseService } from '@app/global/base.service';
import { ChatRoom } from '@app/schemas/chat/room.schema';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class ChatsService extends BaseService<ChatRoom> {
  constructor(@InjectModel(ChatRoom.name) private chatModel: Model<ChatRoom>) {
    super(chatModel);
  }

  populate(args: any): { [key: string | number]: any }[] {
    return [
      {
        path: 'participants',
        match: {
          $or: [{ name: args.search }, { username: args.search }],
        },
      },
    ];
  }
}
