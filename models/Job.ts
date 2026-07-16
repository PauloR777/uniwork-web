import mongoose, { Schema, model, models } from 'mongoose';

export interface IJob {
  _id?: string;
  title: string;
  location: string;
  desc: string;
  contact: string;
  price: number;
  payment: string;
  status: 'available' | 'accepted' | 'completed';
  studentId: string;
  acceptedBy?: string; // <-- เพิ่มช่องเก็บรหัสคนรับงาน
}

const JobSchema = new Schema<IJob>({
  title: { type: String, required: true },
  location: { type: String, required: true },
  desc: { type: String, required: true },
  contact: { type: String, required: true },
  price: { type: Number, required: true },
  payment: { type: String, required: true, default: 'เงินสด' },
  status: { type: String, enum: ['available', 'accepted', 'completed'], default: 'available' },
  studentId: { type: String, required: true, default: 'รุ่นพี่ผู้ลึกลับ' },
  acceptedBy: { type: String, default: null } // <-- บันทึกว่าใครเป็นคนกดรับ
}, { timestamps: true });

const Job = models.Job || model<IJob>('Job', JobSchema);
export default Job;