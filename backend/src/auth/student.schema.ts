import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type StudentDocument = HydratedDocument<Student>;

@Schema({ timestamps: true })
export class Student {
  @Prop({ required: true, unique: true, match: /^\d{10}$/ })
  studentId: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true })
  secretPin: string;
}

export const StudentSchema = SchemaFactory.createForClass(Student);
