import { getJobs, createJob } from '@/app/actions/jobs';
import { logoutStudent } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import { getCurrentStudentId } from '@/lib/session';
import AcceptButton from './components/AcceptButton';
import PostOwnerActions from './components/PostOwnerActions';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const currentStudentId = await getCurrentStudentId();
  if (!currentStudentId) redirect('/login');
  const jobs = await getJobs();

  return (
    <div className="min-h-screen bg-[#f7f6f1] pb-16 text-[#183b35] selection:bg-[#d7f36b]">
      <header className="sticky top-0 z-30 border-b border-[#e7e5dc] bg-[#f7f6f1]/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#d7f36b] text-sm font-black shadow-[3px_3px_0_#183b35] transition group-hover:-translate-y-0.5">UW</span>
            <span className="text-xl font-black tracking-tight">UniWork<span className="text-[#ef7258]">.</span></span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/my-jobs" className="rounded-full px-3 py-2 text-xs font-bold text-[#526b64] transition hover:bg-white hover:text-[#183b35] sm:px-4 sm:text-sm">🎒 งานที่รับ</Link>
            <Link href="/history" className="rounded-full px-3 py-2 text-xs font-bold text-[#526b64] transition hover:bg-white hover:text-[#183b35] sm:px-4 sm:text-sm">🗂️ ประวัติ</Link>
            <div className="ml-1 flex items-center gap-2 border-l border-[#deddd4] pl-3 sm:ml-2 sm:pl-4">
              <span className="hidden rounded-full bg-white px-3 py-2 text-xs font-bold text-[#526b64] sm:inline-flex">รหัส {currentStudentId}</span>
              <form action={logoutStudent}>
                <button type="submit" className="rounded-full border border-[#e5e2d7] bg-white px-3 py-2 text-xs font-bold text-[#526b64] transition hover:border-[#ef7258] hover:text-[#d75a42]">ออกจากระบบ</button>
              </form>
            </div>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="relative mt-7 overflow-hidden rounded-[30px] bg-[#183b35] px-6 py-8 text-white shadow-[0_20px_60px_-36px_rgba(24,59,53,.55)] sm:mt-10 sm:px-10 sm:py-10">
          <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full border-[34px] border-white/[0.06] sm:right-10 sm:top-[-100px] sm:h-80 sm:w-80" />
          <div className="absolute -bottom-24 right-24 h-52 w-52 rounded-full bg-[#ef7258]/80 blur-[1px] sm:right-60" />
          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#d7f36b]">
              <span className="h-2 w-2 rounded-full bg-[#d7f36b]" /> พื้นที่งานของเด็กมหาลัย
            </span>
            <h1 className="mt-5 max-w-2xl text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">มีเวลาว่าง?<br className="sm:hidden" /> เปลี่ยนเป็น<span className="text-[#d7f36b]">ค่าขนม</span>กัน</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">หางานใกล้มอ รับงานตามเวลาว่าง หรือโพสต์หาเพื่อนมาช่วยได้ในที่เดียว</p>
            <div className="mt-7 flex flex-wrap gap-2 text-xs font-bold sm:text-sm">
              <span className="rounded-full bg-white/10 px-3 py-2">🕒 เลือกเวลาที่ไหว</span>
              <span className="rounded-full bg-white/10 px-3 py-2">📍 งานรอบมหาลัย</span>
              <span className="rounded-full bg-white/10 px-3 py-2">💸 เห็นค่าจ้างชัด ๆ</span>
            </div>
          </div>
          <span className="absolute bottom-6 right-7 hidden rotate-[-8deg] rounded-xl bg-[#d7f36b] px-4 py-2 text-xs font-black text-[#183b35] shadow-lg sm:block">งานเล็ก เงินเข้า ✦</span>
        </section>

        <div className="mt-8 grid items-start gap-7 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ef7258]">Campus gigs</p>
                <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">งานน่าสนใจช่วงนี้ <span className="text-[#ef7258]">✳</span></h2>
              </div>
              <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#73817b] shadow-sm">{jobs.length} งานเปิดรับ</span>
            </div>

            {jobs.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-[#d8d8ca] bg-white/70 px-6 py-14 text-center">
                <span className="text-5xl">☕</span>
                <h3 className="mt-4 text-xl font-black">บอร์ดยังโล่งอยู่เลย</h3>
                <p className="mt-2 text-sm text-[#7a8781]">มีงานที่อยากให้เพื่อนช่วย? ลองโพสต์ไว้ก่อนได้เลย</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {jobs.map((job) => (
                  <article key={job._id} className="group rounded-[26px] border border-[#e8e6dc] bg-white p-5 shadow-[0_8px_30px_-25px_rgba(24,59,53,.4)] transition duration-200 hover:-translate-y-0.5 hover:border-[#cddc9c] hover:shadow-[0_18px_38px_-28px_rgba(24,59,53,.5)] sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f1f3e8] text-xl">🧑‍🎓</span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-black">{job.studentId}</p>
                          <p className="mt-0.5 text-xs text-[#89928c]">กำลังหาเพื่อนมาช่วยงาน</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#eff6d9] px-3 py-1.5 text-[11px] font-black text-[#547137]">เปิดรับอยู่</span>
                    </div>

                    <h3 className="mt-5 text-xl font-black leading-snug tracking-tight transition group-hover:text-[#477054] sm:text-2xl">{job.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold sm:text-sm">
                      <span className="rounded-full bg-[#f1f7e2] px-3 py-2 text-[#496b39]">💸 ฿{job.price}</span>
                      <span className="rounded-full bg-[#f6f4ef] px-3 py-2 text-[#6d7972]">📍 {job.location}</span>
                      <span className="rounded-full bg-[#fff1eb] px-3 py-2 text-[#ba5a43]">💳 {job.payment}</span>
                    </div>

                    <details className="group/details mt-4 rounded-2xl bg-[#f8f8f4]">
                      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-bold text-[#526b64]">
                        อ่านบรีฟกับช่องทางติดต่อ <span className="transition group-open/details:rotate-180">⌄</span>
                      </summary>
                      <div className="border-t border-[#e9e8df] px-4 py-4 text-sm leading-6 text-[#65746d]">
                        <p className="whitespace-pre-line">{job.desc}</p>
                        <p className="mt-3 font-bold text-[#b7503f]">📞 ติดต่อ: {job.contact}</p>
                      </div>
                    </details>

                    {job.studentId === currentStudentId ? <PostOwnerActions job={job} /> : <div className="mt-4"><AcceptButton jobId={job._id} /></div>}
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[28px] border border-[#e8e6dc] bg-white shadow-[0_16px_45px_-34px_rgba(24,59,53,.5)]">
              <div className="bg-[#e9f2ce] px-6 py-5">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#66804a]">Got a gig?</p>
                <h2 className="mt-1 text-2xl font-black tracking-tight">โพสต์งานของคุณ</h2>
                <p className="mt-1 text-sm text-[#627458]">บอกโจทย์กับค่าจ้างให้ชัด เดี๋ยวเพื่อน ๆ มาช่วยเอง</p>
              </div>

              <form action={async (formData: FormData) => {
                'use server';
                await createJob(formData);
              }} className="flex flex-col gap-4 p-5 sm:p-6">
                <div>
                  <label htmlFor="title" className="mb-1.5 block text-xs font-black text-[#526b64]">ชื่องาน</label>
                  <input id="title" name="title" required maxLength={50} placeholder="เช่น ช่วยถือบูธงานคณะ" className="w-full rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] px-4 py-3 text-sm outline-none transition placeholder:text-[#a8afa8] focus:border-[#829b5d] focus:bg-white focus:ring-4 focus:ring-[#d7f36b]/25" />
                </div>
                <div>
                  <label htmlFor="location" className="mb-1.5 block text-xs font-black text-[#526b64]">ที่ไหนอะ</label>
                  <input id="location" name="location" required placeholder="เช่น หน้ามอ / ตึกคณะ" className="w-full rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] px-4 py-3 text-sm outline-none transition placeholder:text-[#a8afa8] focus:border-[#829b5d] focus:bg-white focus:ring-4 focus:ring-[#d7f36b]/25" />
                </div>
                <div>
                  <label htmlFor="desc" className="mb-1.5 block text-xs font-black text-[#526b64]">ต้องช่วยอะไรบ้าง</label>
                  <textarea id="desc" name="desc" required rows={3} placeholder="เวลา งานที่ต้องทำ รายละเอียดที่ควรรู้..." className="w-full resize-none rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] px-4 py-3 text-sm outline-none transition placeholder:text-[#a8afa8] focus:border-[#829b5d] focus:bg-white focus:ring-4 focus:ring-[#d7f36b]/25" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="price" className="mb-1.5 block text-xs font-black text-[#526b64]">ค่าจ้าง (บาท)</label>
                    <input id="price" name="price" type="number" min="1" required placeholder="300" className="w-full rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] px-4 py-3 text-sm outline-none transition placeholder:text-[#a8afa8] focus:border-[#829b5d] focus:bg-white focus:ring-4 focus:ring-[#d7f36b]/25" />
                  </div>
                  <div>
                    <label htmlFor="contact" className="mb-1.5 block text-xs font-black text-[#526b64]">เบอร์ติดต่อ</label>
                    <input id="contact" name="contact" type="tel" required maxLength={10} minLength={10} pattern="^0[0-9]{9}$" placeholder="08xxxxxxxx" className="w-full rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] px-3 py-3 text-sm outline-none transition placeholder:text-[#a8afa8] focus:border-[#829b5d] focus:bg-white focus:ring-4 focus:ring-[#d7f36b]/25" />
                  </div>
                </div>
                <div>
                  <label htmlFor="payment" className="mb-1.5 block text-xs font-black text-[#526b64]">สะดวกจ่ายแบบไหน</label>
                  <select id="payment" name="payment" className="w-full rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] px-4 py-3 text-sm font-semibold outline-none transition focus:border-[#829b5d] focus:bg-white focus:ring-4 focus:ring-[#d7f36b]/25">
                    <option value="เงินสด">เงินสด</option>
                    <option value="ออนไลน์">โอนผ่านแอป</option>
                    <option value="เลี้ยงข้าว">เลี้ยงข้าว / เลี้ยงน้ำ</option>
                  </select>
                </div>
                <button type="submit" className="mt-1 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#183b35] px-5 py-3.5 text-sm font-black text-white shadow-[4px_4px_0_#d7f36b] transition hover:-translate-y-0.5 hover:bg-[#24554b] active:translate-y-0">
                  ลงโพสต์ หาเพื่อนช่วย <span className="text-[#d7f36b]">↗</span>
                </button>
                <p className="text-center text-[11px] text-[#939c95]">เช็กเบอร์กับรายละเอียดให้ชัวร์ก่อนโพสต์นะ</p>
              </form>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
