import { getJobById, updateJob } from '@/app/actions';
import Link from 'next/link';

export default async function EditJobPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) {
    return <div className="p-10 text-center text-red-500 font-bold">หาโพสต์ไม่เจอ หรือโพสต์โดนลบไปแล้ว!</div>;
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm w-full max-w-lg">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-black text-slate-800">✏️ แก้ไขโพสต์ของคุณ</h1>
          <Link href="/" className="text-sm font-bold text-slate-400 hover:text-slate-600">✕ ยกเลิก</Link>
        </div>

        <form action={updateJob.bind(null, id)} className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-bold text-slate-500">หัวข้องาน</label>
            <input name="title" defaultValue={job.title} required className="w-full border border-slate-200 rounded-lg p-3 bg-slate-50 focus:border-amber-500 outline-none" />
          </div>
          
          <div>
            <label className="text-xs font-bold text-slate-500">พิกัด / สถานที่</label>
            <input name="location" defaultValue={job.location} required className="w-full border border-slate-200 rounded-lg p-3 bg-slate-50 focus:border-amber-500 outline-none" />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500">รายละเอียด</label>
            <textarea name="desc" defaultValue={job.desc} required rows={3} className="w-full border border-slate-200 rounded-lg p-3 bg-slate-50 focus:border-amber-500 outline-none resize-none"></textarea>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-500">ค่าตัว (฿)</label>
              <input name="price" type="number" defaultValue={job.price} required className="w-full border border-slate-200 rounded-lg p-3 bg-slate-50 focus:border-amber-500 outline-none font-bold text-emerald-600" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500">เบอร์โทรติดต่อ</label>
              <input name="contact" defaultValue={job.contact} required maxLength={10} className="w-full border border-slate-200 rounded-lg p-3 bg-slate-50 focus:border-amber-500 outline-none" />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500">วิธีจ่ายตังค์</label>
            <select name="payment" defaultValue={job.payment} className="w-full border border-slate-200 rounded-lg p-3 bg-slate-50 cursor-pointer focus:border-amber-500 outline-none">
              <option value="เงินสด">💵 จ่ายสด</option>
              <option value="ออนไลน์">📱 โอนผ่านแอป</option>
              <option value="เลี้ยงข้าว">🧋 เลี้ยงน้ำ/ข้าว</option>
            </select>
          </div>
          
          <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3.5 rounded-lg mt-4 transition active:scale-[0.98] shadow-md">
            💾 บันทึกการแก้ไข
          </button>
        </form>
      </div>
    </div>
  );
}