import {
  Controller,
  Request,
  Post,
  UseGuards,
  Body,
  Get,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RegisterUserDto } from '../users/dto/user.dto';
import { AuthGuard } from '@nestjs/passport';
import { BaseResponseDto } from '@app/global/base.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(AuthGuard('local'))
  @Post('login')
  async login(
    @Request() req,
  ): Promise<BaseResponseDto<{ access_token: string }>> {
    const result = await this.authService.login(req.user);
    return new BaseResponseDto(result);
  }

  @Post('register')
  async register(@Body() dto: RegisterUserDto) {
    const result = await this.authService.register(dto);
    return new BaseResponseDto(result);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }
}
