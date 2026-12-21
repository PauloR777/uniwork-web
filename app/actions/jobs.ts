'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { backendJson } from '@/lib/backend-api';
import type { JobRecord } from '@/types';

function jobInput(formData: FormData) {
  return {
    title: formData.get('title'),
    location: formData.get('location'),
    desc: formData.get('desc'),
    contact: formData.get('contact'),
    price: Number(formData.get('price')),
    payment: formData.get('payment'),
  };
}

export async function getJobs(): Promise<JobRecord[]> {
  return backendJson<JobRecord[]>('/jobs');
}

export async function getJobById(jobId: string): Promise<JobRecord | null> {
  try {
    return await backendJson<JobRecord>(`/jobs/${encodeURIComponent(jobId)}`);
  } catch {
    return null;
  }
}

export async function createJob(formData: FormData) {
  try {
    await backendJson('/jobs', { method: 'POST', body: JSON.stringify(jobInput(formData)) });
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'สร้างโพสต์ไม่สำเร็จ' };
  }
}

export async function acceptJob(jobId: string) {
  await backendJson(`/jobs/${encodeURIComponent(jobId)}/accept`, { method: 'POST' });
  redirect('/my-jobs');
}

export async function deleteJob(jobId: string) {
  await backendJson(`/jobs/${encodeURIComponent(jobId)}`, { method: 'DELETE' });
  revalidatePath('/');
}

export async function updateJob(jobId: string, formData: FormData): Promise<void> {
  await backendJson(`/jobs/${encodeURIComponent(jobId)}`, {
    method: 'PATCH', body: JSON.stringify(jobInput(formData)),
  });
  revalidatePath('/');
}

export async function getMyAcceptedJobs(): Promise<JobRecord[]> {
  return backendJson<JobRecord[]>('/jobs/mine/accepted');
}

export async function completeJob(jobId: string) {
  await backendJson(`/jobs/${encodeURIComponent(jobId)}/complete`, { method: 'POST' });
  revalidatePath('/my-jobs');
  revalidatePath('/history');
}

export async function getHistory(): Promise<{ posted: JobRecord[]; worked: JobRecord[] } | null> {
  return backendJson<{ posted: JobRecord[]; worked: JobRecord[] }>('/jobs/history');
}
