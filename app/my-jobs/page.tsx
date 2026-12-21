import { getMyAcceptedJobs, completeJob } from '@/app/actions/jobs';
import { logoutStudent } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import { getCurrentStudentId } from '@/lib/session';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function MyJobsPage() {
  const currentStudentId = await getCurrentStudentId();

  if (!currentStudentId) redirect('/login');

  const myJobs = await getMyAcceptedJobs();

  return (
    <div className="min-h-screen bg-[#f7f6f1] font-sans text-[#183b35] pb-20">
      
      {/* TOP BAR */}
      <header className="sticky top-0 z-50 border-b border-[#e7e5dc] bg-[#f7f6f1]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3 text-xl font-black tracking-tight transition hover:text-[#ef7258]">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#d7f36b] text-sm shadow-[3px_3px_0_#183b35]">UW</span> UniWork
          </Link>
          
          <div className="flex items-center gap-4">
            <Link href="/" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#526b64] transition hover:bg-[#e9f2ce]">
              ← ไปส่องงาน
            </Link>
            <span className="text-sm font-semibold text-slate-600">👤 {currentStudentId}</span>
            <form action={logoutStudent}>
              <button type="submit" className="text-xs font-bold text-slate-400 hover:text-red-500 transition">ออกระบบ</button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto mt-10 px-4">
        <div className="mb-8 border-b border-[#dfdfd5] pb-5">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ef7258]">My active gigs</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight">งานที่เรารับไว้ <span className="text-[#ef7258]">🎒</span></h1>
          <p className="mt-2 text-sm text-[#77837c]">ทักคนโพสต์ เช็กเวลานัด แล้วไปลุยกัน!</p>
        </div>

        <div className="flex flex-col gap-5">
          {myJobs.length === 0 ? (
            <div className="rounded-[28px] border border-[#e8e6dc] bg-white px-6 py-12 text-center shadow-sm">
              <span className="mb-3 block text-5xl">🛋️</span>
              <h3 className="text-xl font-black">ยังไม่มีงานในมือเลย</h3>
              <p className="mt-2 text-sm text-[#77837c]">แวะไปส่องบอร์ด เผื่อเจองานที่เข้าทาง</p>
              <Link href="/" className="mt-5 inline-flex rounded-full bg-[#183b35] px-5 py-3 text-sm font-black text-white shadow-[3px_3px_0_#d7f36b]">ไปหางานกัน ↗</Link>
            </div>
          ) : (
            myJobs.map((job) => (
              <div key={job._id} className="relative overflow-hidden rounded-[26px] border border-[#e8e6dc] bg-white p-6 shadow-sm">
                {/* ป้ายกำกับ */}
                <div className="absolute right-0 top-0 rounded-bl-2xl bg-[#e9f2ce] px-4 py-2 text-xs font-black text-[#547137]">
                  กำลังลุย ⏳
                </div>

                <h3 className="mb-2 mt-3 text-2xl font-black tracking-tight text-[#183b35]">{job.title}</h3>
                <p className="mb-4 text-sm font-medium text-[#77837c]">โพสต์โดย {job.studentId}</p>
                
                <div className="mb-5 rounded-2xl border border-[#e8e6dc] bg-[#f8f8f4] p-4">
                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <p><span className="font-bold text-[#526b64]">📍 จุดนัด:</span> {job.location}</p>
                    <p><span className="font-bold text-[#526b64]">💸 ค่าจ้าง:</span> <span className="font-black text-[#547137]">฿{job.price}</span> ({job.payment})</p>
                  </div>
                  <hr className="border-slate-200 mb-3" />
                  <p className="text-sm text-slate-700 leading-relaxed mb-4"><span className="font-bold">📝 บรีฟงาน:</span> {job.desc}</p>
                  
                  {/* เบอร์โทรชัดๆ */}
                  <div className="rounded-2xl border border-[#f3d7cd] bg-[#fff4ef] p-3 text-center">
                    <p className="mb-1 text-xs font-bold text-[#ad5a47]">📞 ทักคนโพสต์ได้ที่</p>
                    <a href={`tel:${job.contact}`} className="text-2xl font-black tracking-wider text-[#183b35] hover:text-[#ef7258]">{job.contact}</a>
                  </div>
                </div>

                <form action={completeJob.bind(null, job._id)}>
                  <button type="submit" className="w-full rounded-2xl bg-[#183b35] py-3.5 font-black text-white shadow-[3px_3px_0_#d7f36b] transition hover:-translate-y-0.5 hover:bg-[#24554b] active:translate-y-0">
                    ✅ ปิดงานนี้ เรียบร้อยแล้ว
                  </button>
                </form>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
