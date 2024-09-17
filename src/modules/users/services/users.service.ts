import { BaseResponseDto, PaginationMetaDto } from '@app/global/dto';
import { User } from '@app/schemas/user/user.schema';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async list(queries: any): Promise<BaseResponseDto<User[]>> {
    const { search, limit = 10, page = 1 } = queries;

    const filters = {};

    if (search) {
      filters['name'] = new RegExp(search, 'i');
      filters['username'] = new RegExp(search, 'i');
    }

    const totalItems = await this.userModel.countDocuments(filters).exec();

    const result = await this.userModel
      .find(filters)
      .skip(page)
      .limit(Number(limit))
      .exec();

    // Create pagination metadata
    const meta = new PaginationMetaDto(page, limit, totalItems);

    // Return response with data and meta
    return new BaseResponseDto(result, meta);
  }

  async detail(id: string): Promise<User> {
    const result = await this.userModel.findOne({ id });
    return result;
  }
}
