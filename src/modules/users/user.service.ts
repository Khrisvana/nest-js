import { User } from '@app/schemas/user/user.schema';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private UserModel: Model<User>,
  ) {}

  async detail(id: string): Promise<User> {
    const result = await this.UserModel.findOne({ id });
    return result;
  }
}
