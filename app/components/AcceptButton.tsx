'use client';

import { acceptJob } from '@/app/actions/jobs';

export default function AcceptButton({ jobId }: { jobId: string }) {
  return (
    <form action={acceptJob.bind(null, jobId)}>
      <button type="submit" onClick={(event) => {
        if (!window.confirm('รับงานนี้เลยไหม? ถ้ารับแล้วอย่าลืมทักไปคุยรายละเอียดกับคนโพสต์นะ')) event.preventDefault();
      }} className="w-full rounded-2xl bg-[#183b35] py-3.5 font-black text-white shadow-[3px_3px_0_#d7f36b] transition hover:-translate-y-0.5 hover:bg-[#24554b] active:translate-y-0">
        🤝 งานนี้น่าสน รับเลย
      </button>
    </form>
  );
}
