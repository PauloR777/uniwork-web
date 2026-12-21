import { getJobById, updateJob } from '@/app/actions';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentStudentId } from '@/lib/session';

export default async function EditJobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const currentStudentId = await getCurrentStudentId();
  if (!currentStudentId) redirect('/login');
  const job = await getJobById(id);

  if (!job || job.studentId !== currentStudentId || job.status !== 'available') {
    return <div className="min-h-screen bg-[#f7f6f1] p-10 text-center font-bold text-[#ba5a43]">หาโพสต์ไม่เจอ หรือมีคนปิดรับงานนี้ไปแล้ว</div>;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f6f1] p-4">
      <div className="w-full max-w-lg rounded-[28px] border border-[#e8e6dc] bg-white p-6 shadow-[0_18px_50px_-36px_rgba(24,59,53,.55)] sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div><p className="text-xs font-black uppercase tracking-[0.18em] text-[#ef7258]">Make it clear</p><h1 className="mt-1 text-2xl font-black tracking-tight text-[#183b35]">แก้โพสต์กันหน่อย ✏️</h1></div>
          <Link href="/" className="rounded-full bg-[#f7f6f1] px-4 py-2 text-sm font-bold text-[#526b64] hover:bg-[#e9f2ce]">ยกเลิก</Link>
        </div>

        <form action={updateJob.bind(null, id)} className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-bold text-[#526b64]">ชื่องาน</label>
            <input name="title" defaultValue={job.title} required className="mt-1 w-full rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] p-3 outline-none focus:border-[#829b5d] focus:ring-4 focus:ring-[#d7f36b]/25" />
          </div>
          
          <div>
            <label className="text-xs font-bold text-[#526b64]">สถานที่</label>
            <input name="location" defaultValue={job.location} required className="mt-1 w-full rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] p-3 outline-none focus:border-[#829b5d] focus:ring-4 focus:ring-[#d7f36b]/25" />
          </div>

          <div>
            <label className="text-xs font-bold text-[#526b64]">รายละเอียดงาน</label>
            <textarea name="desc" defaultValue={job.desc} required rows={3} className="mt-1 w-full resize-none rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] p-3 outline-none focus:border-[#829b5d] focus:ring-4 focus:ring-[#d7f36b]/25"></textarea>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-[#526b64]">ค่าจ้าง (บาท)</label>
              <input name="price" type="number" defaultValue={job.price} min="1" required className="mt-1 w-full rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] p-3 font-bold text-[#547137] outline-none focus:border-[#829b5d] focus:ring-4 focus:ring-[#d7f36b]/25" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#526b64]">เบอร์ติดต่อ</label>
              <input name="contact" defaultValue={job.contact} type="tel" required maxLength={10} minLength={10} pattern="^0[0-9]{9}$" className="mt-1 w-full rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] p-3 outline-none focus:border-[#829b5d] focus:ring-4 focus:ring-[#d7f36b]/25" />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#526b64]">จ่ายแบบไหนดี</label>
            <select name="payment" defaultValue={job.payment} className="mt-1 w-full cursor-pointer rounded-2xl border border-[#e5e4db] bg-[#fbfbf8] p-3 outline-none focus:border-[#829b5d] focus:ring-4 focus:ring-[#d7f36b]/25">
              <option value="เงินสด">เงินสด</option>
              <option value="ออนไลน์">โอนผ่านแอป</option>
              <option value="เลี้ยงข้าว">เลี้ยงข้าว / เลี้ยงน้ำ</option>
            </select>
          </div>
          
          <button type="submit" className="mt-3 w-full rounded-2xl bg-[#183b35] py-3.5 font-black text-white shadow-[3px_3px_0_#d7f36b] transition hover:-translate-y-0.5 hover:bg-[#24554b]">
            เซฟโพสต์นี้ ↗
          </button>
        </form>
      </div>
    </div>
  );
}
