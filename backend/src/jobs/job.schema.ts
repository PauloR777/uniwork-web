import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type JobDocument = HydratedDocument<Job>;
export type JobStatus = 'available' | 'accepted' | 'completed';

@Schema({ timestamps: true })
export class Job {
  @Prop({ required: true, minlength: 3, maxlength: 50 }) title: string;
  @Prop({ required: true, minlength: 2 }) location: string;
  @Prop({ required: true, minlength: 5 }) desc: string;
  @Prop({ required: true, match: /^0\d{9}$/ }) contact: string;
  @Prop({ required: true, min: 0 }) price: number;
  @Prop({ required: true, default: 'เงินสด' }) payment: string;
  @Prop({ required: true, enum: ['available', 'accepted', 'completed'], default: 'available' }) status?: JobStatus;
  @Prop({ required: true }) studentId: string;
  @Prop({ default: null }) acceptedBy?: string | null;
}

export const JobSchema = SchemaFactory.createForClass(Job);
