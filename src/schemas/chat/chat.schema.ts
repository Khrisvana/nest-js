import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Friend } from '../user/friend.schema';
import { ChatGroup } from './group.schema';

@Schema({ timestamps: true })
export class Message extends Document {
  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  userId: Types.ObjectId;

  // Friend or Group ID
  @Prop({ required: true, type: Types.ObjectId })
  chatableId: Types.ObjectId;

  // Identify if chat is group or friend chat
  @Prop({ required: true, enum: [Friend.name, ChatGroup.name] })
  chatableType: string;

  @Prop({ required: true })
  content: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const MessageSchema = SchemaFactory.createForClass(Message);
