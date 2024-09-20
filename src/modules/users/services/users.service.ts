import { BaseService } from '@app/global/base.service';
import { User } from '@app/schemas/user/user.schema';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class UsersService extends BaseService<User> {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {
    super(userModel);
  }

  filter(args: any): { [P in keyof User]?: any } {
    const filters = {};

    if (args.search) {
      filters['name'] = new RegExp(args.search, 'i');
      filters['username'] = new RegExp(args.search, 'i');
    }

    return filters;
  }
}
