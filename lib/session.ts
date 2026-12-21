import { cookies } from 'next/headers';
import { backendJson } from '@/lib/backend-api';

export async function getCurrentStudentId() {
  const cookieStore = await cookies();
  if (!cookieStore.get('studentId')) return null;
  try {
    const result = await backendJson<{ studentId: string }>('/auth/me');
    return result.studentId;
  } catch {
    return null;
  }
}
