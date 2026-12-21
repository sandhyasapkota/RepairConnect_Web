import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true, collection: 'users' })
export class User {
  @Prop({ required: true, trim: true })
  fullname: string;
  @Prop({
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
  })
  email: string;
  @Prop({ required: true, trim: true, minLength: 8 })
  password: string;
  @Prop({ required: true, trim: true })
  city: string;
  @Prop({
    required: true,
    trim: true,
    minlength: 10,
    maxlength: 10,
    unique: true,
  })
  phonenumber: string;

  @Prop({ default: 'default-profile.png', trim: true })
  profilePicture: string;

  @Prop({ default: 'user', enum: ['admin', 'user', 'technician'], trim: true })
  role: string;
}
export type UserDocument = User & Document;
export const UserSchema = SchemaFactory.createForClass(User);
