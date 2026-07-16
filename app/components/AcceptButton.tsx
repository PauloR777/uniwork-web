'use client';

import { acceptJob } from '@/app/actions/jobs';

export default function AcceptButton({ jobId }: { jobId: string }) {
  return (
    <form action={() => {
      // 🔴 เด้งถามยืนยันตรงนี้!
      if (window.confirm('คุณแน่ใจนะว่าจะรับงานนี้?\n(รับแล้วห้ามเท ทักไปหาคนจ้างด้วยนะ!)')) {
        acceptJob(jobId);
      }
    }}>
      <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg transition active:scale-[0.99]">
        🤝 ดีล! รับงานนี้ (ยืนยัน)
      </button>
    </form>
  );
}