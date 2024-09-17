import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from '@app/schemas/user/user.schema';
import { RegisterUserDto } from '../users/dto/user.dto';
import { BaseResponseDto } from '@app/global/dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string): Promise<any> {
    const user = await this.userModel.findOne({ username }).select('+password');

    if (user && (await bcrypt.compare(password, user.password))) {
      return user;
    }
    return null;
  }

  async login(user: any): Promise<BaseResponseDto<{ access_token: string }>> {
    const payload = {
      id: user._id,
      email: user.email,
      name: user.name,
    };

    return new BaseResponseDto({
      access_token: this.jwtService.sign(payload),
    });
  }

  async register(dto: RegisterUserDto): Promise<BaseResponseDto<User>> {
    const newUser = new this.userModel(dto);
    return new BaseResponseDto(await newUser.save());
  }
}
