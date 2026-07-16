import { getJobs, createJob } from '@/app/actions/jobs';
import { logoutStudent } from '@/app/actions/auth';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import AcceptButton from './components/AcceptButton';
import PostOwnerActions from './components/PostOwnerActions';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const cookieStore = await cookies();
  const currentStudentId = cookieStore.get('studentId')?.value;

  if (!currentStudentId) redirect('/login');

  const jobs = await getJobs();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-20 selection:bg-indigo-100">

      {/* 🌐 TOP BAR - Glassmorphism นิดๆ ให้ดูแพง */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex justify-between items-center overflow-x-auto">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0 mr-4">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <span className="text-sm">💼</span>
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">
              UniWork
            </span>
          </Link>

          <div className="flex items-center gap-3 shrink-0">
            <Link href="/my-jobs" className="flex items-center gap-1.5 text-xs md:text-sm font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-all shadow-sm border border-indigo-100 hover:-translate-y-0.5">
              <span>🎒</span> งานของฉัน
            </Link>

            <Link href="/history" className="flex items-center gap-1.5 text-xs md:text-sm font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 px-4 py-2 rounded-xl transition-all shadow-sm border border-amber-100 hover:-translate-y-0.5">
              <span>📜</span> ประวัติ
            </Link>

            <div className="flex items-center gap-3 pl-4 border-l-2 border-slate-200">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-[10px] font-bold text-slate-400 tracking-wider">STUDENT ID</span>
                <span className="text-sm font-black text-slate-700 leading-none">{currentStudentId}</span>
              </div>
              <form action={logoutStudent}>
                <button type="submit" className="w-8 h-8 bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-full flex items-center justify-center transition-colors shadow-inner" title="ออกจากระบบ">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto mt-8 px-4 flex flex-col md:flex-row gap-8 items-start">

        {/* =========================================
            📱 ฝั่งซ้าย: FEED กระดานงาน
            ========================================= */}
        <section className="w-full md:w-2/3 flex flex-col gap-6">
          <div className="flex items-center justify-between border-b-2 border-indigo-100 pb-3">
            <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
              🔥 กระดานงานด่วน
            </h2>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">อัปเดตล่าสุด</span>
          </div>

          {jobs.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center">
              <span className="text-5xl opacity-30 block mb-4">💤</span>
              <h3 className="text-lg font-bold text-slate-600">ยังไม่มีใครตั้งโพสต์เลย</h3>
              <p className="text-slate-400 text-sm mt-1">เป็นโอกาสดีที่คุณจะโพสต์หางาน หรือไปนอนพักก่อนก็ได้</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {jobs.map((job: any) => (
                <div key={job._id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">

                  {/* Header: ผู้โพสต์ */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600 rounded-2xl flex items-center justify-center font-bold text-xl shadow-inner">
                        👽
                      </div>
                      <div>
                        <p className="font-black text-slate-900 leading-tight">{job.studentId}</p>
                        <p className="text-[11px] font-bold text-indigo-500 uppercase tracking-wider">กำลังหาคนใจดีมาช่วย</p>
                      </div>
                    </div>
                  </div>

                  {/* Content: รายละเอียดหลัก */}
                  <h3 className="text-2xl font-black text-slate-800 mb-4 group-hover:text-indigo-600 transition-colors">{job.title}</h3>

                  <div className="flex flex-wrap gap-2 text-sm font-bold mb-5">
                    <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-1.5 rounded-xl shadow-sm flex items-center gap-1.5">
                      <span className="text-lg leading-none">💸</span> ฿{job.price}
                    </span>
                    <span className="bg-slate-50 border border-slate-200 text-slate-700 px-4 py-1.5 rounded-xl shadow-sm flex items-center gap-1.5">
                      <span className="text-lg leading-none">📍</span> {job.location}
                    </span>
                  </div>

                  {/* Details: Accordion */}
                  <details className="group/details bg-slate-50 border border-slate-200 rounded-2xl mb-5 overflow-hidden transition-all">
                    <summary className="p-4 font-bold text-sm text-indigo-600 outline-none list-none flex justify-between items-center cursor-pointer hover:bg-slate-100 transition-colors">
                      <span className="flex items-center gap-2">👇 <span className="underline decoration-indigo-200 underline-offset-4">ดูรายละเอียดเพิ่มเติม</span></span>
                      <span className="group-open/details:rotate-180 transition-transform duration-300 bg-white p-1 rounded-full shadow-sm">▼</span>
                    </summary>
                    <div className="p-5 pt-2 text-sm text-slate-700 bg-white border-t border-slate-100">
                      <div className="mb-4">
                        <span className="block text-xs font-black text-slate-400 mb-1 tracking-wider">📝 บรีฟงาน</span>
                        <p className="whitespace-pre-line leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">{job.desc}</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <span className="block text-xs font-black text-slate-400 mb-0.5 tracking-wider">💳 วิธีจ่ายเงิน</span>
                          <span className="font-bold text-slate-800">{job.payment}</span>
                        </div>
                        <div className="flex-1 bg-red-50 p-3 rounded-xl border border-red-100">
                          <span className="block text-xs font-black text-red-400 mb-0.5 tracking-wider">📞 เบอร์โทรศัพท์</span>
                          <span className="font-black text-red-600 tracking-wider">{job.contact}</span>
                        </div>
                      </div>
                    </div>
                  </details>

                  {/* Action Buttons */}
                  {job.studentId === currentStudentId ? (
                    <PostOwnerActions job={job} />
                  ) : (
                    <AcceptButton jobId={job._id} />
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* =========================================
            💻 ฝั่งขวา: SIDEBAR (ฟอร์มตั้งโพสต์)
            ========================================= */}
        <section className="w-full md:w-1/3 sticky top-24">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xl shadow-indigo-100/50">

            <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-white shadow-md">
                📢
              </div>
              <h2 className="text-xl font-black text-slate-800">สร้างโพสต์ใหม่</h2>
            </div>

            <form
              action={async (formData: FormData) => {
                'use server';
                await createJob(formData);
              }}
              className="flex flex-col gap-4"
            >

              <div>
                <label className="block text-[10px] font-black text-slate-400 mb-1 tracking-widest uppercase">หัวชื่องาน</label>
                <input
                  name="title"
                  required
                  maxLength={50} // 🔴 เติมตรงนี้! บังคับห้ามเกิน 50 ตัวอักษร
                  placeholder="เช่น จ้างไปต่อคิวตี 5"
                  className="w-full text-sm font-semibold border border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 bg-slate-50 transition-all placeholder:font-normal placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-500 mb-1 tracking-widest uppercase">สถานที่</label>
                <input name="location" required placeholder="เช่น หน้ามอ, ใต้ตึกคณะ" className="w-full text-sm font-bold border-2 border-slate-100 rounded-xl p-3 outline-none focus:border-indigo-400 focus:bg-indigo-50/30 bg-slate-50 transition-all placeholder:font-normal placeholder:text-slate-400" />
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-500 mb-1 tracking-widest uppercase">รายละเอียด</label>
                <textarea name="desc" required rows={3} placeholder="บอกมาเลยว่าต้องทำอะไรบ้าง..." className="w-full text-sm font-medium border-2 border-slate-100 rounded-xl p-3 outline-none focus:border-indigo-400 focus:bg-indigo-50/30 bg-slate-50 resize-none transition-all placeholder:font-normal placeholder:text-slate-400"></textarea>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-black text-slate-500 mb-1 tracking-widest uppercase">ค่าตัว (฿)</label>
                  <input name="price" type="number" required placeholder="ใจป้ำหน่อย" className="w-full text-lg border-2 border-slate-100 rounded-xl p-3 outline-none focus:border-emerald-400 focus:bg-emerald-50/30 bg-slate-50 font-black text-emerald-600 transition-all placeholder:font-normal placeholder:text-slate-400 placeholder:text-sm" />
                </div>
                <div>
                  <label className="block text-[11px] font-black text-slate-500 mb-1 tracking-widest uppercase">เบอร์ติดต่อ</label>
                  <input
                    name="contact"
                    type="tel"
                    required
                    maxLength={10}
                    minLength={10}
                    pattern="^0[0-9]{9}$"
                    title="กรุณากรอกเบอร์โทรศัพท์ 10 หลัก และต้องขึ้นต้นด้วย 0 เท่านั้น"
                    placeholder="08XXXXXXXX"
                    className="w-full text-sm font-bold tracking-wider border-2 border-slate-100 rounded-xl p-3.5 outline-none focus:border-indigo-400 focus:bg-indigo-50/30 bg-slate-50 transition-all placeholder:font-normal placeholder:text-slate-400 placeholder:tracking-normal"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-500 mb-1 tracking-widest uppercase">วิธีจ่ายเงิน</label>
                <select name="payment" className="w-full text-sm font-bold border-2 border-slate-100 rounded-xl p-3 outline-none focus:border-indigo-400 focus:bg-indigo-50/30 bg-slate-50 cursor-pointer transition-all text-slate-700">
                  <option value="เงินสด">💵 จ่ายเงินสด</option>
                  <option value="ออนไลน์">📱 โอนผ่านแอปธนาคาร</option>
                  <option value="เลี้ยงข้าว">🧋 เลี้ยงน้ำ / เลี้ยงข้าว</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-lg py-4 rounded-xl mt-4 transition-all active:scale-[0.98] shadow-lg hover:shadow-indigo-500/30 flex items-center justify-center gap-2">
                🚀 ประกาศหาคนช่วย
              </button>
            </form>
          </div>
        </section>

      </main>
    </div>
  );
}