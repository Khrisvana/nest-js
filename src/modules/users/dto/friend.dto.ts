import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateFriendDto {
  @IsNumber()
  @IsNotEmpty()
  id: string;
}

export class UpdateFriendDto {
  @IsString()
  nickname: string;
}
