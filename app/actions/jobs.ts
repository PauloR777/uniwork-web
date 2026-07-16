'use server'

import connectToDatabase from '@/lib/mongodb';
import Job from '@/models/Job';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const JobSchema = z.object({
  title: z.string().min(3, "หัวข้องานสั้นเกินไป").max(50, "หัวข้องานยาวเกินไป"),
  location: z.string().min(2, "กรุณาระบุสถานที่ให้ชัดเจน"),
  desc: z.string().min(5, "รายละเอียดงานต้องมีความชัดเจน"),
  price: z.number().positive("ค่าจ้างต้องมากกว่า 0 บาท"),
  contact: z.string().regex(/^0\d{9}$/, "เบอร์โทรศัพท์ต้องมี 10 หลักและขึ้นต้นด้วย 0"),
  payment: z.string()
});

export async function getJobs() {
  await connectToDatabase();
  const jobs = await Job.find({ status: 'available' }).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(jobs)); 
}

export async function getJobById(jobId: string) {
  await connectToDatabase();
  const job = await Job.findById(jobId).lean();
  return job ? JSON.parse(JSON.stringify(job)) : null;
}

export async function createJob(formData: FormData) {
  await connectToDatabase();
  const cookieStore = await cookies();
  const currentStudentId = cookieStore.get('studentId')?.value;
  
  if (!currentStudentId) throw new Error("Unauthorized");

  const validation = JobSchema.safeParse({
    title: formData.get('title'),
    location: formData.get('location'),
    desc: formData.get('desc'),
    price: Number(formData.get('price')),
    contact: formData.get('contact'),
    payment: formData.get('payment')
  });

  if (!validation.success) return { error: validation.error.issues[0]?.message ?? 'ข้อมูลไม่ถูกต้อง' };

  await Job.create({
    ...validation.data,
    studentId: currentStudentId,
  });

  revalidatePath('/'); 
}

export async function acceptJob(jobId: string) {
  await connectToDatabase();
  const cookieStore = await cookies();
  const currentStudentId = cookieStore.get('studentId')?.value;
  
  if (!currentStudentId) return;

  const job = await Job.findById(jobId);
  if (job.studentId === currentStudentId) return; // ดักจับขั้นสุด: ป้องกันการกดรับงานตัวเองผ่าน API

  await Job.findByIdAndUpdate(jobId, { 
    status: 'accepted',
    acceptedBy: currentStudentId 
  });
  
  revalidatePath('/');
  redirect('/my-jobs');
}

export async function deleteJob(jobId: string) {
  await connectToDatabase();
  const cookieStore = await cookies();
  const currentStudentId = cookieStore.get('studentId')?.value;
  
  const job = await Job.findById(jobId);
  if (job && job.studentId === currentStudentId) {
    await Job.findByIdAndDelete(jobId);
    revalidatePath('/');
  }
}

export async function updateJob(jobId: string, formData: FormData) {
  await connectToDatabase();
  const cookieStore = await cookies();
  const currentStudentId = cookieStore.get('studentId')?.value;

  const job = await Job.findById(jobId);
  if (job && job.studentId === currentStudentId) {
    await Job.findByIdAndUpdate(jobId, {
      title: formData.get('title'),
      location: formData.get('location'),
      desc: formData.get('desc'),
      contact: formData.get('contact'),
      price: Number(formData.get('price')),
      payment: formData.get('payment'),
    });
    revalidatePath('/');
  }
}

export async function getMyAcceptedJobs() {
  await connectToDatabase();
  const cookieStore = await cookies();
  const currentStudentId = cookieStore.get('studentId')?.value;
  if (!currentStudentId) return [];
  const jobs = await Job.find({ status: 'accepted', acceptedBy: currentStudentId }).sort({ updatedAt: -1 }).lean();
  return JSON.parse(JSON.stringify(jobs)); 
}

export async function completeJob(jobId: string) {
  await connectToDatabase();
  await Job.findByIdAndUpdate(jobId, { status: 'completed' });
  revalidatePath('/my-jobs');
}

export async function getHistory() {
  await connectToDatabase();
  const cookieStore = await cookies();
  const currentStudentId = cookieStore.get('studentId')?.value;
  if (!currentStudentId) return null;

  const myPosts = await Job.find({ studentId: currentStudentId }).sort({ createdAt: -1 }).lean();
  const myWorkedJobs = await Job.find({ acceptedBy: currentStudentId }).sort({ updatedAt: -1 }).lean();

  return {
    posted: JSON.parse(JSON.stringify(myPosts)),
    worked: JSON.parse(JSON.stringify(myWorkedJobs))
  };
}