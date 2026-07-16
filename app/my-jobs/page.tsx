import { getMyAcceptedJobs, completeJob } from '@/app/actions/jobs';
import { logoutStudent } from '@/app/actions/auth';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function MyJobsPage() {
  const cookieStore = await cookies();
  const currentStudentId = cookieStore.get('studentId')?.value;

  if (!currentStudentId) redirect('/login');

  const myJobs = await getMyAcceptedJobs();

  return (
    <div className="min-h-screen bg-[#F1F5F9] font-sans text-slate-800 pb-20">
      
      {/* TOP BAR */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex justify-between items-center">
          <Link href="/" className="text-xl font-extrabold text-slate-900 tracking-tight hover:text-indigo-600 transition">
            💼 UniWork
          </Link>
          
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition">
              ← กลับหน้าบอร์ดรวม
            </Link>
            <span className="text-sm font-semibold text-slate-600">👤 {currentStudentId}</span>
            <form action={logoutStudent}>
              <button type="submit" className="text-xs font-bold text-slate-400 hover:text-red-500 transition">ออกระบบ</button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto mt-10 px-4">
        <div className="mb-8 border-b-2 border-indigo-100 pb-4">
          <h1 className="text-2xl font-black text-slate-800">🎒 งานที่คุณกดรับไว้</h1>
          <p className="text-slate-500 text-sm mt-1">รีบโทรไปหาคนจ้าง แล้วทำให้เสร็จล่ะ!</p>
        </div>

        <div className="flex flex-col gap-5">
          {myJobs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <span className="text-4xl grayscale opacity-50 mb-3 block">🛋️</span>
              <h3 className="font-bold text-slate-700">ยังไม่ได้รับงานใครเลย</h3>
              <p className="text-sm text-slate-500 mt-1">กลับไปหน้าแรกแล้วหาตังค์ได้แล้ววัยรุ่น!</p>
              <Link href="/" className="inline-block mt-4 bg-indigo-600 text-white font-bold px-6 py-2 rounded-lg">ไปหาเงิน 🚀</Link>
            </div>
          ) : (
            myJobs.map((job: any) => (
              <div key={job._id} className="bg-white border-2 border-indigo-200 rounded-xl p-6 shadow-md relative overflow-hidden">
                {/* ป้ายกำกับ */}
                <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                  กำลังทำ ⏳
                </div>

                <h3 className="text-2xl font-black text-slate-800 mb-2 mt-2">{job.title}</h3>
                <p className="text-slate-500 text-sm font-medium mb-4">จ้างโดย: {job.studentId}</p>
                
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg mb-5">
                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <p><span className="font-bold text-slate-700">📍 พิกัด:</span> {job.location}</p>
                    <p><span className="font-bold text-slate-700">💸 ค่าตัว:</span> <span className="text-emerald-600 font-bold">฿{job.price}</span> ({job.payment})</p>
                  </div>
                  <hr className="border-slate-200 mb-3" />
                  <p className="text-sm text-slate-700 leading-relaxed mb-4"><span className="font-bold">📝 บรีฟงาน:</span> {job.desc}</p>
                  
                  {/* เบอร์โทรชัดๆ */}
                  <div className="bg-blue-50 border border-blue-200 p-3 rounded text-center">
                    <p className="text-xs text-blue-600 font-bold mb-1">📞 เบอร์โทรผู้จ้าง (รีบโทรไปยืนยันเลย!)</p>
                    <p className="text-2xl font-black text-blue-700 tracking-wider">{job.contact}</p>
                  </div>
                </div>

                {/* ปุ่มลบงาน (เสร็จแล้ว) */}
                <form action={completeJob.bind(null, job._id)}>
                  <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg transition active:scale-[0.99] shadow-sm">
                    ✅ ทำเสร็จแล้ว! (ลบออกจากรายการ)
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