import { getHistory } from '@/app/actions/jobs';
import { logoutStudent } from '@/app/actions/auth';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function HistoryPage() {
  const cookieStore = await cookies();
  const currentStudentId = cookieStore.get('studentId')?.value;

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
    <div className="min-h-screen bg-[#F1F5F9] font-sans text-slate-800 pb-20">
      
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex justify-between items-center">
          <Link href="/" className="text-xl font-extrabold text-slate-900 tracking-tight hover:text-indigo-600 transition">
            💼 UniWork
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition">← หน้าหลัก</Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto mt-8 px-4 flex flex-col md:flex-row gap-8">
        
        {/* คอลัมน์ซ้าย: งานที่ฉันไปรับมา */}
        <section className="w-full md:w-1/2">
          <h2 className="text-xl font-black text-slate-800 mb-4 border-b-2 border-emerald-200 pb-2">
            🤝 งานที่ฉันไปรับทำ ({history?.worked.length})
          </h2>
          <div className="flex flex-col gap-4">
            {history?.worked.length === 0 ? (
              <p className="text-slate-500 text-sm">ยังไม่เคยไปรับงานใครเลย</p>
            ) : (
              history?.worked.map((job: any) => (
                <div key={job._id} className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm relative overflow-hidden">
                  <div className={`absolute top-0 right-0 px-3 py-1 text-xs font-bold text-white rounded-bl-lg ${job.status === 'completed' ? 'bg-emerald-500' : 'bg-indigo-500'}`}>
                    {job.status === 'completed' ? '✅ ทำเสร็จแล้ว' : '⏳ กำลังทำ'}
                  </div>
                  <h3 className="font-bold text-slate-800 mt-2">{job.title}</h3>
                  <p className="text-xs text-slate-500 mb-2">รับงานเมื่อ: {formatDate(job.updatedAt)}</p>
                  <p className="text-sm text-emerald-600 font-bold">ได้ค่าตัว: ฿{job.price}</p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* คอลัมน์ขวา: งานที่ฉันโพสต์ */}
        <section className="w-full md:w-1/2">
          <h2 className="text-xl font-black text-slate-800 mb-4 border-b-2 border-amber-200 pb-2">
            📢 งานที่ฉันตั้งโพสต์ ({history?.posted.length})
          </h2>
          <div className="flex flex-col gap-4">
            {history?.posted.length === 0 ? (
              <p className="text-slate-500 text-sm">ยังไม่เคยโพสต์หาคนช่วยเลย</p>
            ) : (
              history?.posted.map((job: any) => (
                <div key={job._id} className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm relative overflow-hidden">
                  <div className={`absolute top-0 right-0 px-3 py-1 text-xs font-bold text-white rounded-bl-lg ${
                    job.status === 'available' ? 'bg-amber-500' : job.status === 'completed' ? 'bg-slate-400' : 'bg-indigo-500'
                  }`}>
                    {job.status === 'available' ? '🔥 ยังว่าง' : job.status === 'completed' ? 'จบงานแล้ว' : 'มีคนรับแล้ว'}
                  </div>
                  <h3 className="font-bold text-slate-800 mt-2">{job.title}</h3>
                  <p className="text-xs text-slate-500 mb-2">โพสต์เมื่อ: {formatDate(job.createdAt)}</p>
                  <p className="text-sm text-slate-600">คนรับงาน: <span className="font-bold text-indigo-600">{job.acceptedBy || 'ยังไม่มี'}</span></p>
                </div>
              ))
            )}
          </div>
        </section>

      </main>
    </div>
  );
}