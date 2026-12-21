'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { backendJson } from '@/lib/backend-api';

function fields(formData: FormData, keys: string[]) {
  return Object.fromEntries(keys.map((key) => [key, formData.get(key)]));
}

export async function registerStudent(formData: FormData) {
  try {
    return await backendJson<{ success: true; message: string }>('/auth/register', {
      method: 'POST', body: JSON.stringify(fields(formData, ['studentId', 'password', 'secretPin'])),
    });
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'สมัครสมาชิกไม่สำเร็จ' };
  }
}

export async function loginStudent(formData: FormData) {
  try {
    const result = await backendJson<{ success: true; token: string }>('/auth/login', {
      method: 'POST', body: JSON.stringify(fields(formData, ['studentId', 'password'])),
    });
    const cookieStore = await cookies();
    cookieStore.set('studentId', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return { success: true };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'เข้าสู่ระบบไม่สำเร็จ' };
  }
}

export async function logoutStudent() {
  const cookieStore = await cookies();
  cookieStore.delete('studentId');
  redirect('/login');
}

export async function resetPassword(formData: FormData) {
  try {
    return await backendJson<{ success: true; message: string }>('/auth/reset-password', {
      method: 'POST', body: JSON.stringify(fields(formData, ['studentId', 'secretPin', 'newPassword'])),
    });
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'รีเซ็ตรหัสผ่านไม่สำเร็จ' };
  }
}
