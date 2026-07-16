'use server'

import connectToDatabase from '@/lib/mongodb';
import Student from '@/models/Student';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';
import { z } from 'zod'; // ใช้ตรวจสอบโครงสร้างข้อมูล

// ดักจับรูปแบบข้อมูลอย่างเข้มงวดด้วย Zod
const RegisterSchema = z.object({
  studentId: z.string().regex(/^\d{10}$/, { message: "รหัสนักศึกษาต้องเป็นตัวเลข 10 หลัก" }),
  password: z.string().min(6, { message: "รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร" }),
  secretPin: z.string().regex(/^\d{4}$/, { message: "PIN ต้องเป็นตัวเลข 4 หลัก" })
});

export async function registerStudent(formData: FormData) {
  await connectToDatabase();
  
  // ตรวจสอบความถูกต้องของข้อมูล (Validation)
  const validation = RegisterSchema.safeParse({
    studentId: formData.get('studentId'),
    password: formData.get('password'),
    secretPin: formData.get('secretPin')
  });

  if (!validation.success) {
    return { error: validation.error.issues[0]?.message ?? 'ข้อมูลไม่ถูกต้อง' };
  }

  const { studentId, password, secretPin } = validation.data;

  try {
    const salt = await bcrypt.genSalt(12); // เพิ่มระดับการเข้ารหัสเป็น 12 (ช้าลงแต่ปลอดภัยขึ้นมาก)
    const hashedPassword = await bcrypt.hash(password, salt);

    await Student.create({ studentId, password: hashedPassword, secretPin });
    return { success: true, message: "🎉 สมัครสำเร็จเข้าสู่ระบบได้เลย" };
  } catch (error: any) {
    if (error.code === 11000) return { error: "รหัสนักศึกษานี้อยู่ในระบบแล้ว" };
    return { error: "ระบบฐานข้อมูลขัดข้อง กรุณาลองใหม่ภายหลัง" };
  }
}

export async function loginStudent(formData: FormData) {
  await connectToDatabase();
  const studentId = formData.get('studentId') as string;
  const password = formData.get('password') as string;

  if (!/^\d{10}$/.test(studentId)) return { error: "รูปแบบรหัสนักศึกษาไม่ถูกต้อง" };

  const student = await Student.findOne({ studentId });
  if (!student) return { error: "ข้อมูลผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" }; // ใช้ข้อความกลางๆ เพื่อความปลอดภัย ไม่ให้แฮ็กเกอร์เดาได้ว่ามีรหัสนี้ไหม
  
  const isMatch = await bcrypt.compare(password, student.password);
  if (!isMatch) return { error: "ข้อมูลผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" };

  const cookieStore = await cookies();
  cookieStore.set('studentId', studentId, { 
    httpOnly: true, 
    secure: process.env.NODE_ENV === 'production', 
    sameSite: 'strict', 
    maxAge: 60 * 60 * 24 * 7 
  });
  
  return { success: true };
}

export async function logoutStudent() {
  const cookieStore = await cookies();
  cookieStore.delete('studentId');
  redirect('/login');
}

export async function resetPassword(formData: FormData) {
  await connectToDatabase();
  const studentId = formData.get('studentId') as string;
  const secretPin = formData.get('secretPin') as string;
  const newPassword = formData.get('newPassword') as string;

  if (!/^\d{10}$/.test(studentId) || !/^\d{4}$/.test(secretPin) || newPassword.length < 6) {
    return { error: "ข้อมูลไม่ถูกต้องตามเงื่อนไขความปลอดภัย" };
  }

  const student = await Student.findOne({ studentId });
  if (!student || student.secretPin !== secretPin) return { error: "รหัสลับ (PIN) ไม่ถูกต้อง" };

  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(newPassword, salt);

  await Student.updateOne({ studentId }, { password: hashedPassword });
  return { success: true, message: "✅ รีเซ็ตรหัสผ่านสำเร็จ" };
}