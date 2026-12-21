import { cookies } from 'next/headers';

const backendUrl = process.env.BACKEND_URL || 'http://localhost:4000';

export async function backendApi(path: string, init: RequestInit = {}) {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.getAll().map(({ name, value }) => `${name}=${value}`).join('; ');
  const headers = new Headers(init.headers);
  if (!headers.has('content-type') && init.body) headers.set('content-type', 'application/json');
  if (cookieHeader) headers.set('cookie', cookieHeader);

  return fetch(`${backendUrl}/api${path}`, { ...init, headers, cache: 'no-store' });
}

export async function backendJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await backendApi(path, init);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = Array.isArray(body.message) ? body.message[0] : body.message;
    throw new Error(typeof message === 'string' ? message : 'ระบบไม่พร้อมใช้งานชั่วคราว');
  }
  return body as T;
}
