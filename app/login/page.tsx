'use client';

import { useState } from 'react';
import { loginStudent, registerStudent, resetPassword } from '@/app/actions/auth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setIsLoading(true);
    
    const formData = new FormData(e.currentTarget);

    if (mode === 'login') {
      const res = await loginStudent(formData);
      if (res?.error) setError(res.error);
      if (res?.success) {
        router.push('/');
        router.refresh();
      }
    } else if (mode === 'register') {
      const res = await registerStudent(formData);
      if (res?.error) setError(res.error);
      if (res?.success) {
        setMessage(res.message);
        setMode('login'); 
      }
    } else if (mode === 'forgot') {
      const res = await resetPassword(formData);
      if (res?.error) setError(res.error);
      if (res?.success) {
        setMessage(res.message);
        setMode('login');
      }
    }
    setIsLoading(false);
  };

  const onlyNumbers = (e: React.FormEvent<HTMLInputElement>) => {
    e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '');
  };

  return (
    <div className="min-h-screen w-full flex bg-[#0f172a] font-sans overflow-hidden selection:bg-blue-500/30">
      
      {/* =========================================
          LEFT PANEL (BRANDING & TRUST) - โชว์เฉพาะจอใหญ่
          ========================================= */}
      <div className="hidden lg:flex w-[45%] relative p-12 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
        <div className="absolute top-[-10%] -left-[10%] w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] -right-[10%] w-96 h-96 bg-emerald-600/20 rounded-full blur-[100px]"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 border border-white/10">
              <span className="text-white font-black text-2xl tracking-tighter">UW</span>
            </div>
            <div className="text-white font-black text-2xl tracking-widest kanit uppercase">UniWork <span className="text-blue-400">Portal</span></div>
          </div>

          <h1 className="text-5xl font-black text-white leading-[1.1] mb-6 kanit">
            ระบบจัดหางาน <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              สำหรับนักศึกษา
            </span>
          </h1>
          <p className="text-slate-400 text-lg sarabun max-w-md leading-relaxed mb-12">
            แพลตฟอร์มอย่างเป็นทางการ ปลอดภัย เชื่อถือได้ การันตี สแกนบัตรนักศึกษาเพื่อเริ่มต้นใช้งาน
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm w-max">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 text-xl">🛡️</div>
              <div>
                <div className="text-white font-bold kanit">Verified Employers</div>
                <div className="text-slate-400 text-xs sarabun">ผู้จ้างงานผ่านการยืนยันตัวตน 100%</div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm w-max">
              <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 text-xl">💳</div>
              <div>
                <div className="text-white font-bold kanit">Fast & Secure Payout</div>
                <div className="text-slate-400 text-xs sarabun">ปลอดภัย</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-slate-500 text-xs font-mono border-t border-white/10 pt-6">
          <span>© 2026 Maejo University. All rights reserved.</span>
          <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> SYSTEM ONLINE</span>
        </div>
      </div>

      {/* =========================================
          RIGHT PANEL (LOGIN / SMART CARD)
          ========================================= */}
      <div className="w-full lg:w-[55%] flex flex-col items-center justify-center bg-slate-50 relative p-6 sm:p-12 overflow-y-auto">
        
        {/* Lanyard & Card Container */}
        <div className="relative w-full max-w-md mx-auto mt-16 lg:mt-8 group" style={{ perspective: '1200px' }}>
          
          {/* สายคล้องคอ (Lanyard) */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-44 h-32 border-t-[18px] border-blue-900 rounded-t-[100px] z-10 drop-shadow-xl transition-all duration-300 group-hover:-translate-y-2"></div>
          {/* คลิปหนีบบัตร */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-8 h-10 bg-gradient-to-b from-slate-700 to-slate-900 rounded-md shadow-lg z-20 border border-slate-600"></div>
          {/* ห่วงเหล็ก */}
          <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 bg-gradient-to-br from-gray-200 via-gray-400 to-gray-600 rounded-full border-4 border-slate-300 shadow-[0_5px_15px_rgba(0,0,0,0.3)] z-30 flex items-center justify-center">
            <div className="w-8 h-8 bg-[#0f172a] rounded-full shadow-inner"></div>
          </div>

          {/* ตัวบัตรนักศึกษา (Smart Card) */}
          <div 
            className="relative bg-white rounded-3xl overflow-hidden border border-slate-200 transition-all duration-700 animate-card-swing flex flex-col"
            style={{ 
              boxShadow: '0 40px 80px -20px rgba(0, 0, 0, 0.2), 0 0 0 10px rgba(255,255,255,0.7) inset',
              transformOrigin: 'top center'
            }}
          >
            {/* Holographic Watermark */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiAvPgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iI2YxZjVmOSIgc3Ryb2tlLXdpZHRoPSIxIiAvPgo8L3N2Zz4=')] opacity-50 pointer-events-none z-0"></div>

            {/* แถบสีด้านบนของบัตร */}
            <div className={`h-4 w-full transition-colors duration-500 relative z-10 ${
              mode === 'login' ? 'bg-blue-600' : 
              mode === 'register' ? 'bg-emerald-600' : 
              'bg-amber-500'
            }`}></div>

            {/* Header บัตร */}
            <div className="px-7 pt-6 pb-4 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#0f172a] text-white rounded-lg flex items-center justify-center text-xl font-black shadow-md">
                  UW
                </div>
                <div>
                  <div className="text-[#0f172a] font-black text-xl tracking-tight leading-none kanit">STUDENT ID</div>
                  <div className="text-[10px] text-slate-500 font-bold mt-1 tracking-widest uppercase">Maejo University</div>
                </div>
              </div>
              
              {/* ชิปทองคำ (Smart Card Chip) ให้ดูสมจริงน่าเชื่อถือ */}
              <div className="w-11 h-9 bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-600 rounded-md border border-yellow-500/50 flex flex-col justify-between p-1 opacity-90 shadow-sm">
                <div className="w-full h-[1px] bg-yellow-700/30"></div>
                <div className="flex justify-between h-full py-1">
                  <div className="w-[1px] h-full bg-yellow-700/30"></div>
                  <div className="w-4 h-full border border-yellow-700/20 rounded-sm"></div>
                  <div className="w-[1px] h-full bg-yellow-700/30"></div>
                </div>
                <div className="w-full h-[1px] bg-yellow-700/30"></div>
              </div>
            </div>

            <div className="w-full h-[1px] bg-slate-100 relative z-10"></div>

            {/* Content / Title */}
            <div className="px-7 pt-5 relative z-10 flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-black text-[#0f172a] kanit leading-none mb-1">
                  {mode === 'login' && 'ยืนยันตัวตนเข้าสู่ระบบ'}
                  {mode === 'register' && 'ลงทะเบียนบัตรใหม่'}
                  {mode === 'forgot' && 'คำร้องขอกู้คืนรหัส'}
                </h2>
                <p className="text-slate-500 text-sm sarabun font-medium">
                  {mode === 'login' && 'สแกนบัตรเพื่อรับงานและเช็ครายได้'}
                  {mode === 'register' && 'สร้างโปรไฟล์เพื่อเปิดรับรายได้พิเศษ'}
                  {mode === 'forgot' && 'กรอกรหัสนักศึกษาเพื่อยืนยันตัวตน'}
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="px-7 pt-6 pb-8 relative z-10">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-5 font-medium flex items-center gap-2">
                  <span>🚨</span> {error}
                </div>
              )}
              {message && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-lg text-sm mb-5 font-medium flex items-center gap-2">
                  <span>✅</span> {message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* รหัสนักศึกษา */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5 tracking-widest uppercase">Student ID Number</label>
                  <input 
                    name="studentId" 
                    required 
                    maxLength={10} 
                    pattern="\d{10}" 
                    onInput={onlyNumbers} 
                    placeholder="670410xxxx"
                    className="w-full font-mono text-xl tracking-[4px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg px-4 py-3 text-[#0f172a] font-semibold transition-all outline-none"
                  />
                </div>

                {/* รหัสผ่าน */}
                {mode !== 'forgot' && (
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1.5 tracking-widest uppercase flex justify-between">
                      <span>Access Password</span>
                      {mode === 'login' && <span className="text-blue-500 normal-case">*ห้ามบอกใครเด็ดขาด</span>}
                    </label>
                    <input 
                      name="password" 
                      type="password" 
                      required 
                      minLength={6} 
                      placeholder="••••••••"
                      className="w-full font-mono text-xl tracking-[4px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg px-4 py-3 text-[#0f172a] transition-all outline-none"
                    />
                  </div>
                )}

                {/* รหัสผ่านใหม่ */}
                {mode === 'forgot' && (
                  <div>
                    <label className="block text-[10px] font-bold text-amber-600 mb-1.5 tracking-widest uppercase">New Access Password</label>
                    <input 
                      name="newPassword" 
                      type="password" 
                      required 
                      minLength={6} 
                      placeholder="ตั้งรหัสผ่านใหม่"
                      className="w-full font-mono text-lg tracking-[2px] bg-amber-50 border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 rounded-lg px-4 py-3 text-[#0f172a] transition-all outline-none"
                    />
                  </div>
                )}

                {/* PIN */}
                {mode !== 'login' && (
                  <div>
                    <label className="block text-[10px] font-bold text-emerald-600 mb-1.5 tracking-widest uppercase">Security PIN (4 Digits)</label>
                    <input 
                      name="secretPin" 
                      type="password"
                      required 
                      maxLength={4} 
                      pattern="\d{4}" 
                      onInput={onlyNumbers} 
                      placeholder="••••"
                      className="w-full font-mono text-2xl tracking-[16px] text-center bg-emerald-50 border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 rounded-lg px-4 py-3 text-[#0f172a] font-black transition-all outline-none"
                    />
                    {mode === 'register' && <p className="text-[10px] text-slate-400 mt-1.5 font-medium">*รหัสนี้ใช้สำหรับยืนยันการถอนเงินเข้าบัญชีธนาคาร</p>}
                  </div>
                )}

                <div className="pt-2">
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className={`w-full font-bold text-lg py-4 rounded-xl shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-white kanit tracking-wide ${
                      mode === 'forgot' 
                        ? 'bg-[#ea580c] hover:bg-[#c2410c]' 
                        : mode === 'register'
                        ? 'bg-[#059669] hover:bg-[#047857]'
                        : 'bg-[#0f172a] hover:bg-[#1e293b]'
                    } ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
                  >
                    {isLoading ? 'Processing...' : 
                      mode === 'login' ? 'AUTHENTICATE / เข้าสู่ระบบ' : 
                      mode === 'register' ? 'REGISTER / ออกบัตรใหม่' : 'RESET / ยืนยันรหัสใหม่'
                    }
                  </button>
                </div>
              </form>
            </div>

            {/* แถบบาร์โค้ดด้านล่าง (Barcode) */}
            <div className="mt-auto h-20 bg-slate-100 border-t border-slate-200 flex flex-col justify-center px-7 relative overflow-hidden">
              <div className="font-mono text-[9px] text-slate-400 tracking-[3px] mb-1">AUTH. ID: UW-8X9P2Q</div>
              <div className="h-8 flex items-center justify-between opacity-60">
                {Array.from({ length: 45 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="bg-[#0f172a]"
                    style={{ 
                      width: Math.random() > 0.5 ? '2px' : '4px',
                      height: i % 5 === 0 ? '100%' : '70%' 
                    }}
                  ></div>
                ))}
              </div>
              {/* เส้นสแกนสีแดง */}
              <div className="absolute top-0 bottom-0 w-full bg-gradient-to-r from-transparent via-red-500/20 to-transparent animate-scan flex items-center justify-center pointer-events-none">
                <div className="h-full w-[1px] bg-red-500 shadow-[0_0_8px_1px_rgba(239,68,68,0.8)]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* ส่วน Navigation ด้านล่าง (ดูทางการแบบเว็บมหาลัย) */}
        <div className="mt-10 w-full max-w-md mx-auto relative z-10 flex flex-col items-center gap-4">
          
          {mode === 'login' && (
            <div className="w-full bg-white p-2 rounded-xl shadow-sm border border-slate-200 flex">
              <button 
                type="button"
                onClick={() => { setMode('register'); setError(''); setMessage(''); }}
                className="flex-1 py-3 text-sm font-bold kanit text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
              >
                + สมัครสมาชิกใหม่
              </button>
              <div className="w-[1px] bg-slate-200 my-2"></div>
              <button 
                type="button"
                onClick={() => { setMode('forgot'); setError(''); setMessage(''); }}
                className="flex-1 py-3 text-sm font-bold kanit text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
              >
                ลืมรหัสผ่าน?
              </button>
            </div>
          )}

          {mode !== 'login' && (
            <button 
              onClick={() => { setMode('login'); setError(''); setMessage(''); }}
              className="text-slate-500 hover:text-[#0f172a] text-sm font-bold kanit flex items-center gap-2 transition-colors py-2 px-4 rounded-lg hover:bg-slate-200/50"
            >
              ← กลับไปหน้าเข้าสู่ระบบ
            </button>
          )}

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mt-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
            256-bit SSL Secure Connection
          </div>
        </div>
      </div>

      {/* Global styles for animations & fonts */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;700;900&family=Sarabun:wght@400;500;700&display=swap');

        .kanit { font-family: 'Kanit', sans-serif; }
        .sarabun { font-family: 'Sarabun', sans-serif; }

        @keyframes card-swing {
          0% { transform: rotate(-5deg) translateY(30px) scale(0.95); opacity: 0; }
          40% { transform: rotate(2deg) translateY(-5px) scale(1.02); }
          70% { transform: rotate(-1deg) translateY(0) scale(1); }
          100% { transform: rotate(0deg) translateY(0) scale(1); opacity: 1; }
        }
        .animate-card-swing {
          animation: card-swing 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        @keyframes scan {
          0% { transform: translateX(-150%); }
          50% { transform: translateX(150%); }
          100% { transform: translateX(-150%); }
        }
        .animate-scan {
          animation: scan 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}