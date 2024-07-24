import { User } from '@app/schemas/user/user.schema';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { LoginUserDto, RegisterUserDto } from './dto/user.dto';
import bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private UserModel: Model<User>,
  ) {}

  async register(dto: RegisterUserDto): Promise<User> {
    const result = new this.UserModel(dto);
    return await result.save();
  }

  async login(req: Request, dto: LoginUserDto) {
    const user = await this.UserModel.findOne({ username: dto.username });

    if (!user) {
      throw new NotFoundException('Wrong username or password.');
    }

    const match = await bcrypt.compare(dto.password, user.password);
    if (!match) {
      throw new NotFoundException('Wrong username or password.');
    }

    // Temporary
    return user;

    // return {
    //   fullName: user.fullName,
    //   email: user.email,
    //   accessToken: await this.authService.createAccessToken(user._id),
    //   refreshToken: await this.authService.createRefreshToken(req, user._id),
    // };
  }
}
