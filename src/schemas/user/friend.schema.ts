import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class Friend extends Document {
  @Prop({ required: true, type: [{ type: Types.ObjectId, ref: 'User' }] })
  userA: Types.ObjectId;

  @Prop({ required: true, type: [{ type: Types.ObjectId, ref: 'User' }] })
  userB: Types.ObjectId;

  @Prop({ required: false })
  nicknameA: string;

  @Prop({ required: false })
  nicknameB: string;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const FriendSchema = SchemaFactory.createForClass(Friend);
