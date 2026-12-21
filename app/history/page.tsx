import { getHistory } from '@/app/actions/jobs';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getCurrentStudentId } from '@/lib/session';

export const dynamic = 'force-dynamic';

export default async function HistoryPage() {
  const currentStudentId = await getCurrentStudentId();

  if (!currentStudentId) redirect('/login');

  const history = await getHistory();

  // ฟังก์ชันช่วยจัดรูปแบบวันที่และเวลา
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('th-TH', { 
      year: 'numeric', month: 'short', day: 'numeric', 
      hour: '2-digit', minute: '2-digit' 
    });
  };

  return (
    <div className="min-h-screen bg-[#f7f6f1] font-sans text-[#183b35] pb-20">
      
      <header className="sticky top-0 z-50 border-b border-[#e7e5dc] bg-[#f7f6f1]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3 text-xl font-black tracking-tight transition hover:text-[#ef7258]">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#d7f36b] text-sm shadow-[3px_3px_0_#183b35]">UW</span> UniWork
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#526b64] transition hover:bg-[#e9f2ce]">← กลับบอร์ด</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-8 max-w-5xl px-4 sm:px-6">
        <div className="mb-7">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ef7258]">Your campus recap</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight">เรื่องราวที่เราไปลุยมา <span className="text-[#ef7258]">✦</span></h1>
          <p className="mt-2 text-sm text-[#77837c]">รวมทั้งงานที่รับไว้และงานที่ชวนเพื่อนมาช่วย</p>
        </div>
        <div className="flex flex-col gap-8 md:flex-row">
        
        {/* คอลัมน์ซ้าย: งานที่ฉันไปรับมา */}
        <section className="w-full md:w-1/2">
          <h2 className="mb-4 border-b border-[#dfe5d4] pb-3 text-xl font-black text-[#183b35]">
            🤝 งานที่เราไปรับ <span className="text-sm text-[#89928c]">({history?.worked.length})</span>
          </h2>
          <div className="flex flex-col gap-4">
            {history?.worked.length === 0 ? (
              <p className="rounded-2xl bg-white p-5 text-sm text-[#77837c]">ยังไม่เคยไปรับงานใครเลย ไว้เจองานถูกใจก็ค่อยลุย 💚</p>
            ) : (
              history?.worked.map((job) => (
                <div key={job._id} className="relative overflow-hidden rounded-[22px] border border-[#e8e6dc] bg-white p-5 shadow-sm">
                  <div className={`absolute right-0 top-0 rounded-bl-2xl px-3 py-2 text-xs font-black ${job.status === 'completed' ? 'bg-[#e9f2ce] text-[#547137]' : 'bg-[#fff1eb] text-[#ba5a43]'}`}>
                    {job.status === 'completed' ? '✅ จบงานแล้ว' : '⏳ กำลังลุย'}
                  </div>
                  <h3 className="font-bold text-slate-800 mt-2">{job.title}</h3>
                  <p className="mb-2 text-xs text-[#89928c]">อัปเดตเมื่อ {formatDate(job.updatedAt)}</p>
                  <p className="text-sm font-black text-[#547137]">ค่าจ้าง ฿{job.price}</p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* คอลัมน์ขวา: งานที่ฉันโพสต์ */}
        <section className="w-full md:w-1/2">
          <h2 className="mb-4 border-b border-[#f0ddd3] pb-3 text-xl font-black text-[#183b35]">
            📢 งานที่เราโพสต์ <span className="text-sm text-[#89928c]">({history?.posted.length})</span>
          </h2>
          <div className="flex flex-col gap-4">
            {history?.posted.length === 0 ? (
              <p className="rounded-2xl bg-white p-5 text-sm text-[#77837c]">ยังไม่มีโพสต์เลย ถ้ามีงานก็ชวนเพื่อนมาช่วยได้นะ ✨</p>
            ) : (
              history?.posted.map((job) => (
                <div key={job._id} className="relative overflow-hidden rounded-[22px] border border-[#e8e6dc] bg-white p-5 shadow-sm">
                  <div className={`absolute top-0 right-0 px-3 py-1 text-xs font-bold text-white rounded-bl-lg ${
                    job.status === 'available' ? 'bg-amber-500' : job.status === 'completed' ? 'bg-slate-400' : 'bg-indigo-500'
                  }`}>
                    {job.status === 'available' ? '🔥 ยังว่าง' : job.status === 'completed' ? 'จบงานแล้ว' : 'มีคนรับแล้ว'}
                  </div>
                  <h3 className="font-bold text-slate-800 mt-2">{job.title}</h3>
                  <p className="mb-2 text-xs text-[#89928c]">โพสต์เมื่อ {formatDate(job.createdAt)}</p>
                  <p className="text-sm text-[#6d7972]">เพื่อนที่รับงาน: <span className="font-black text-[#183b35]">{job.acceptedBy || 'กำลังรอเพื่อนมารับ 👀'}</span></p>
                </div>
              ))
            )}
          </div>
        </section>

        </div>
      </main>
    </div>
  );
}
