import { IsMongoId, IsNotEmpty, IsString } from 'class-validator';

export class CreateFriendDto {
  @IsMongoId()
  @IsNotEmpty()
  id: string;
}

export class UpdateFriendDto {
  @IsString()
  nickname: string;
}
