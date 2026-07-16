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
  <div className="min-h-screen bg-[#E8D5B8] flex items-center justify-center p-6 font-sans overflow-hidden relative">
    {/* Corkboard texture background */}
    <div className="absolute inset-0 bg-[radial-gradient(#D4A373_0.8px,transparent_1px)] bg-[length:20px_20px] opacity-40"></div>
    
    {/* Subtle wood grain overlay */}
    <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#C19A6B_0,#C19A6B_2px,transparent_2px,transparent_12px)] opacity-20"></div>

    <div className="relative w-full max-w-md">
      {/* Lanyard + Card Container */}
      <div className="relative mx-auto" style={{ perspective: '1200px' }}>
        
        {/* Lanyard */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-36 h-28 border-t-[14px] border-[#334155] rounded-t-full z-10"></div>
        <div className="absolute -top-9 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#475569] rounded-full shadow-inner z-20"></div>
        
        {/* Grommet (metal ring) */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-11 h-11 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full border-4 border-gray-700 z-30 flex items-center justify-center">
          <div className="w-6 h-6 bg-gray-800 rounded-full"></div>
        </div>

        {/* Student ID Card */}
        <div 
          className={`relative bg-white rounded-2xl shadow-2xl overflow-hidden border-8 border-[#1E2937] transition-all duration-700 animate-card-swing`}
          style={{ 
            boxShadow: '0 35px 60px -15px rgba(0, 0, 0, 0.5)',
            transformOrigin: 'top center'
          }}
        >
          {/* Card Header / Status Bar */}
          <div className={`h-2.5 w-full ${
            mode === 'login' ? 'bg-blue-600' : 
            mode === 'register' ? 'bg-emerald-600' : 
            'bg-amber-600'
          }`}></div>

          {/* University Logo / Header */}
          <div className="px-6 pt-5 pb-2 flex items-center justify-between border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1E2937] text-white rounded-xl flex items-center justify-center text-xl font-bold">UW</div>
              <div>
                <div className="text-[#1E2937] font-bold text-xl tracking-tight leading-none">UniWork</div>
                <div className="text-[10px] text-slate-500 -mt-0.5">มหาวิทยาลัยงานพาร์ทไทม์แม่โจ้</div>
              </div>
            </div>

            {/* Status Badge */}
            <div className={`px-4 py-1 text-xs font-bold rounded-full text-white tracking-widest shadow-inner border border-white/30 ${
              mode === 'login' ? 'bg-blue-600' : 
              mode === 'register' ? 'bg-emerald-600' : 
              'bg-amber-600'
            }`}>
              {mode === 'login' && 'ACTIVE MEMBER'}
              {mode === 'register' && 'NEW APPLICANT'}
              {mode === 'forgot' && 'REISSUE REQUEST'}
            </div>
          </div>

          {/* Photo Area + Title */}
          <div className="px-6 pt-6 flex gap-5">
            <div className="w-24 h-32 bg-slate-100 border-2 border-slate-300 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden relative">
              <span className="text-6xl opacity-30">👨‍🎓</span>
              {/* Hologram effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 via-transparent to-purple-400/10"></div>
            </div>

            <div className="flex-1">
              <h1 className="text-2xl font-bold text-[#1E2937] leading-none mb-1 kanit">
                {mode === 'login' && 'เข้าสู่ระบบ'}
                {mode === 'register' && 'สมัครสมาชิก'}
                {mode === 'forgot' && 'กู้คืนบัญชี'}
              </h1>
              <p className="text-slate-600 text-sm sarabun">
                {mode === 'login' && 'บัตรนักศึกษาของคุณพร้อมใช้งาน'}
                {mode === 'register' && 'สร้างบัตรใหม่เพื่อเริ่มรับงาน'}
                {mode === 'forgot' && 'ขอออกบัตรใหม่'}
              </p>
            </div>
          </div>

          {/* Form Content */}
          <div className="px-6 pt-6 pb-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm mb-6 font-medium">
                {error}
              </div>
            )}
            {message && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl text-sm mb-6 font-medium">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 tracking-widest">STUDENT ID</label>
                <input 
                  name="studentId" 
                  required 
                  maxLength={10} 
                  pattern="\d{10}" 
                  onInput={onlyNumbers} 
                  placeholder="670410xxxx"
                  className="w-full font-mono text-lg tracking-[3px] bg-slate-50 border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-5 py-4 text-slate-800"
                />
              </div>

              {mode !== 'forgot' && (
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5 tracking-widest">PASSWORD</label>
                  <input 
                    name="password" 
                    type="password" 
                    required 
                    minLength={6} 
                    placeholder="••••••••"
                    className="w-full font-mono text-lg bg-slate-50 border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-5 py-4 text-slate-800"
                  />
                </div>
              )}

              {mode === 'forgot' && (
                <div>
                  <label className="block text-xs font-bold text-emerald-600 mb-1.5 tracking-widest">NEW PASSWORD</label>
                  <input 
                    name="newPassword" 
                    type="password" 
                    required 
                    minLength={6} 
                    placeholder="รหัสผ่านใหม่"
                    className="w-full font-mono text-lg bg-emerald-50 border border-emerald-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 rounded-xl px-5 py-4 text-slate-800"
                  />
                </div>
              )}

              {mode !== 'login' && (
                <div>
                  <label className="block text-xs font-bold text-amber-600 mb-1.5 tracking-widest">SECRET PIN (4 หลัก)</label>
                  <input 
                    name="secretPin" 
                    required 
                    maxLength={4} 
                    pattern="\d{4}" 
                    onInput={onlyNumbers} 
                    placeholder="1234"
                    className="w-full font-mono text-2xl tracking-[8px] bg-amber-50 border border-amber-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 rounded-xl px-5 py-4 text-slate-800"
                  />
                </div>
              )}

              <button 
                type="submit" 
                disabled={isLoading}
                className={`w-full font-bold text-lg py-4 rounded-2xl shadow-inner transition-all active:scale-[0.97] flex items-center justify-center gap-2 text-white ${
                  mode === 'forgot' 
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600' 
                    : 'bg-gradient-to-r from-[#1E2937] to-slate-800'
                }`}
              >
                {isLoading ? 'กำลังสแกนบัตร...' : 
                  mode === 'login' ? 'สแกนเข้าสู่ระบบ' : 
                  mode === 'register' ? 'ออกบัตรใหม่' : 'ยืนยันกู้คืน'}
              </button>
            </form>
          </div>

          {/* Barcode Section */}
          <div className="relative h-16 bg-[#1E2937] flex items-center px-6 overflow-hidden">
            <div className="font-mono text-[10px] text-white/70 tracking-widest absolute -top-3">STUDENT ID • { /* dynamic student id would go here */ }</div>
            
            {/* Barcode */}
            <div className="flex-1 h-8 bg-white flex items-center justify-between px-1 relative">
              {Array.from({ length: 28 }).map((_, i) => (
                <div 
                  key={i} 
                  className="bg-[#1E2937] w-[3px] h-full"
                  style={{ height: i % 3 === 0 ? '100%' : '65%' }}
                ></div>
              ))}
            </div>

            {/* Scanning line animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-scan"></div>
          </div>

          {/* Footer text on card */}
          <div className="text-center py-3 text-[10px] text-slate-400 font-medium border-t border-slate-100">
            UNIWORK • ระบบงานพาร์ทไทม์สำหรับนักศึกษา
          </div>
        </div>
      </div>

      {/* Corkboard pinned notes */}
      <div className="mt-10 flex flex-col items-center gap-4 relative">
        {mode === 'login' && (
          <>
            {/* Forgot password note */}
            <button 
              onClick={() => { setMode('forgot'); setError(''); setMessage(''); }}
              className="bg-white shadow-md border border-amber-200 hover:border-amber-400 px-6 py-3 rounded-xl text-sm font-medium text-slate-700 flex items-center gap-3 hover:rotate-2 transition-all active:scale-95"
            >
              📌 ลืมรหัสผ่าน? 
            </button>

            {/* Register note */}
            <button 
              onClick={() => { setMode('register'); setError(''); setMessage(''); }}
              className="bg-white shadow-md border border-blue-200 hover:border-blue-400 px-6 py-3 rounded-xl text-sm font-medium text-slate-700 flex items-center gap-3 hover:-rotate-1 transition-all active:scale-95"
            >
              📌 ยังไม่มีบัตร? สมัครเลย
            </button>
          </>
        )}

        {mode !== 'login' && (
          <button 
            onClick={() => { setMode('login'); setError(''); setMessage(''); }}
            className="bg-white shadow-md border border-slate-300 hover:border-slate-400 px-8 py-3 rounded-xl text-sm font-medium text-slate-700 flex items-center gap-3 hover:rotate-1 transition-all active:scale-95"
          >
            ← กลับไปหน้าเข้าสู่ระบบ
          </button>
        )}
      </div>
    </div>

    {/* Global styles for animations */}
    <style jsx>{`
      @import url('https://fonts.googleapis.com/css2?family=Kanit:wght@500;700&family=Sarabun:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');

      .kanit { font-family: 'Kanit', sans-serif; }
      .sarabun { font-family: 'Sarabun', sans-serif; }

      @keyframes card-swing {
        0% { transform: rotate(-8deg); }
        50% { transform: rotate(6deg); }
        100% { transform: rotate(0deg); }
      }
      
      .animate-card-swing {
        animation: card-swing 1.2s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
      }

      @keyframes scan {
        0% { transform: translateX(-120%); }
        100% { transform: translateX(300%); }
      }
      
      .animate-scan {
        animation: scan 2.5s linear infinite;
      }
    `}</style>
  </div>
  );
}