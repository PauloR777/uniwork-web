import mongoose, { Schema, model, models } from 'mongoose';

export interface IStudent {
  _id?: string;
  studentId: string;
  password: string;
  secretPin: string; // <-- เพิ่มบรรทัดนี้
}

const StudentSchema = new Schema<IStudent>({
  studentId: { 
    type: String, 
    required: true, 
    unique: true,
    match: [/^\d{10}$/, 'รหัสนักศึกษาต้องเป็นตัวเลข 10 หลักเท่านั้น']
  },
  password: { 
    type: String, 
    required: true 
  },
  secretPin: { 
    type: String, 
    required: true,
    match: [/^\d{4}$/, 'รหัสลับต้องเป็นตัวเลข 4 หลักเท่านั้น'] // <-- ดักบังคับให้เป็นตัวเลข 4 ตัว
  }
}, { timestamps: true });

const Student = models.Student || model<IStudent>('Student', StudentSchema);
export default Student;