'use client';

import { useState } from 'react';
import { loginStudent, registerStudent, resetPassword } from '@/app/actions/auth';
import { useRouter } from 'next/navigation';

type AuthMode = 'login' | 'register' | 'forgot';

const modeCopy: Record<AuthMode, { eyebrow: string; title: string; description: string; button: string }> = {
  login: {
    eyebrow: 'ดีใจที่กลับมา ✦',
    title: 'พร้อมลุยงาน\nเก็บค่าขนมยัง?',
    description: 'มีงานใหม่รออยู่ เช็กงานที่รับไว้ แล้วไปลุยกันต่อเลย',
    button: 'เข้าไปดูงาน',
  },
  register: {
    eyebrow: 'เริ่มทางของเรา ✦',
    title: 'มีสกิลอะไร\nเอามาปล่อยของ',
    description: 'สร้างบัญชีนักศึกษา แล้วเจองานที่เข้ากับเวลาและความถนัดของคุณ',
    button: 'เปิดบัญชีเลย',
  },
  forgot: {
    eyebrow: 'กู้บัญชีกลับมา ✦',
    title: 'ลืมรหัสไม่เป็นไร\nกลับมาได้เสมอ',
    description: 'ใช้รหัสนักศึกษากับ PIN ที่ตั้งไว้ เพื่อเปลี่ยนรหัสผ่านใหม่',
    button: 'ตั้งรหัสใหม่',
  },
};

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const copy = modeCopy[mode];

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError('');
    setMessage('');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading) return;

    setError('');
    setMessage('');
    setIsLoading(true);

    try {
      const formData = new FormData(event.currentTarget);
      const result = mode === 'login'
        ? await loginStudent(formData)
        : mode === 'register'
          ? await registerStudent(formData)
          : await resetPassword(formData);

      if ('error' in result && result.error) {
        setError(result.error);
        return;
      }

      if (mode === 'login' && 'success' in result && result.success) {
        router.push('/');
        return;
      }

      if ('success' in result && result.success) {
        const successMessage = 'message' in result && typeof result.message === 'string' ? result.message : 'ดำเนินการสำเร็จ';
        setMessage(successMessage);
        setMode('login');
      }
    } catch {
      setError('ระบบไม่พร้อมใช้งานชั่วคราว กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsLoading(false);
    }
  };

  const onlyNumbers = (event: React.FormEvent<HTMLInputElement>) => {
    event.currentTarget.value = event.currentTarget.value.replace(/[^0-9]/g, '');
  };

  return (
    <main className="login-shell min-h-screen overflow-hidden bg-[#f5f3ee] text-[#17211b] selection:bg-[#d7f36b] selection:text-[#17211b]">
      <div className="login-grid mx-auto flex min-h-screen max-w-[1600px] flex-col lg:grid lg:grid-cols-[1.05fr_0.95fr]">
        <section className="login-visual relative flex min-h-[430px] flex-col justify-between overflow-hidden bg-[#173b35] px-6 py-7 text-[#f5f3ee] sm:px-10 sm:py-9 lg:min-h-screen lg:px-16 lg:py-12">
          <div className="grain absolute inset-0 opacity-30" />
          <div className="absolute -right-24 top-24 h-72 w-72 rounded-full border-[38px] border-[#d7f36b]/20 sm:h-96 sm:w-96" />
          <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#ef7258] opacity-90 blur-[2px] sm:h-96 sm:w-96" />
          <div className="absolute right-10 top-12 h-4 w-4 rounded-full bg-[#d7f36b] shadow-[0_0_0_10px_rgba(215,243,107,0.12)] sm:right-20 sm:top-20" />

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#d7f36b] text-lg font-black text-[#173b35] shadow-[4px_4px_0_#102d29]">UW</div>
              <div>
                <p className="kanit text-lg font-bold leading-none tracking-wide">UniWork</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.25em] text-[#d7f36b]">Student network</p>
              </div>
            </div>
            <span className="hidden rounded-full border border-white/20 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 sm:block">Maejo · 2026</span>
          </div>

          <div className="relative z-10 mt-16 max-w-xl lg:mt-0">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#d7f36b]"><span className="h-px w-10 bg-[#d7f36b]" /> งานดี ๆ อยู่ใกล้กว่าที่คิด</p>
            <h1 className="kanit max-w-lg text-5xl font-bold leading-[0.98] tracking-tight sm:text-7xl">มีเวลาว่าง<br />ก็หา<span className="text-[#d7f36b]">ค่าขนม</span>ได้</h1>
            <p className="sarabun mt-7 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">พื้นที่หางานของเด็กมหาลัย เลือกงานตามเวลาว่าง แล้วโตไปพร้อมเพื่อน ๆ รอบตัว</p>

            <div className="mt-10 grid max-w-lg grid-cols-2 gap-3 sm:mt-14 sm:gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:p-5"><span className="text-2xl font-black text-[#d7f36b]">01</span><p className="sarabun mt-3 text-sm text-white/70">งานใกล้มอ เลือกเวลาที่ไหว</p></div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:p-5"><span className="text-2xl font-black text-[#ef7258]">02</span><p className="sarabun mt-3 text-sm text-white/70">มีสกิลก็รับงาน มีงานก็โพสต์ได้</p></div>
            </div>
          </div>

          <div className="relative z-10 mt-14 flex items-end justify-between border-t border-white/15 pt-5 text-xs text-white/50 lg:mt-0"><span>Built for student life</span><span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-[#d7f36b]" /> ระบบพร้อมใช้งาน</span></div>
        </section>

        <section className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10 lg:px-16 lg:py-16">
          <div className="w-full max-w-[470px]">
            <div className="mb-9 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.22em] text-[#718078]">เข้าระบบแป๊บเดียว</span><span className="flex items-center gap-2 text-xs font-bold text-[#718078]"><i className="h-2 w-2 rounded-full bg-[#6bbf75]" /> พร้อมลุย</span></div>

            <div className="mb-8"><p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#ef7258]">{copy.eyebrow}</p><h2 className="kanit whitespace-pre-line text-4xl font-bold leading-tight tracking-tight text-[#173b35] sm:text-5xl">{copy.title}</h2><p className="sarabun mt-4 max-w-md text-base leading-relaxed text-[#718078]">{copy.description}</p></div>

            <div className="mb-8 flex border-b border-[#d8ddd7]"><button type="button" onClick={() => changeMode('login')} className={`relative px-1 pb-4 text-sm font-bold transition-colors ${mode === 'login' ? 'text-[#173b35]' : 'text-[#9ca59e]'}`}>เข้าสู่ระบบ{mode === 'login' && <span className="absolute -bottom-px left-0 right-0 h-0.5 bg-[#ef7258]" />}</button><button type="button" onClick={() => changeMode('register')} className={`relative ml-7 px-1 pb-4 text-sm font-bold transition-colors ${mode === 'register' ? 'text-[#173b35]' : 'text-[#9ca59e]'}`}>สมัครใหม่{mode === 'register' && <span className="absolute -bottom-px left-0 right-0 h-0.5 bg-[#ef7258]" />}</button></div>

            {error && <div role="alert" className="mb-5 border-l-4 border-[#ef7258] bg-[#fff0eb] px-4 py-3 text-sm font-bold text-[#b84c38]">{error}</div>}
            {message && <div role="status" className="mb-5 border-l-4 border-[#6bbf75] bg-[#edf8ed] px-4 py-3 text-sm font-bold text-[#397d43]">{message}</div>}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div><label htmlFor="studentId" className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[#718078]">รหัสนักศึกษา</label><input id="studentId" name="studentId" required maxLength={10} pattern="\d{10}" inputMode="numeric" onInput={onlyNumbers} placeholder="670410xxxx" className="form-field" /></div>

              {mode !== 'forgot' && <div><div className="mb-2 flex items-center justify-between"><label htmlFor="password" className="text-xs font-bold uppercase tracking-[0.18em] text-[#718078]">รหัสผ่าน</label>{mode === 'login' && <span className="text-xs text-[#9ca59e]">อย่างน้อย 6 ตัว</span>}</div><input id="password" name="password" type="password" required minLength={6} placeholder="กรอกรหัสผ่านของคุณ" className="form-field" /></div>}

              {mode === 'forgot' && <div><label htmlFor="newPassword" className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[#718078]">รหัสผ่านใหม่</label><input id="newPassword" name="newPassword" type="password" required minLength={6} placeholder="ตั้งรหัสผ่านใหม่" className="form-field" /></div>}

              {mode !== 'login' && <div><label htmlFor="secretPin" className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[#718078]">รหัสลับ 4 หลัก</label><input id="secretPin" name="secretPin" type="password" required maxLength={4} pattern="\d{4}" inputMode="numeric" onInput={onlyNumbers} placeholder="••••" className="form-field tracking-[0.6em]" /></div>}

              <button type="submit" disabled={isLoading} className="group flex w-full items-center justify-between rounded-xl bg-[#173b35] px-5 py-4 text-left text-white transition hover:bg-[#24544b] disabled:cursor-wait disabled:opacity-60"><span className="kanit text-lg font-bold">{isLoading ? 'กำลังดำเนินการ...' : copy.button}</span><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d7f36b] text-lg font-bold text-[#173b35] transition-transform group-hover:translate-x-1">→</span></button>
            </form>

            <div className="mt-7 flex items-center justify-between text-sm">{mode === 'login' ? <button type="button" onClick={() => changeMode('forgot')} className="font-bold text-[#718078] underline decoration-[#ef7258] underline-offset-4 transition hover:text-[#173b35]">ลืมรหัสผ่าน?</button> : <button type="button" onClick={() => changeMode('login')} className="font-bold text-[#718078] transition hover:text-[#173b35]">← กลับเข้าสู่ระบบ</button>}<span className="text-xs text-[#9ca59e]">ข้อมูลของคุณปลอดภัย</span></div>
            <p className="sarabun mt-12 text-center text-xs leading-relaxed text-[#9ca59e]">เข้ามาหางาน แชร์งาน แล้วเติบโตไปด้วยกันกับ UniWork</p>
          </div>
        </section>
      </div>

      <style jsx>{`
        .form-field { width: 100%; border: 1px solid #d8ddd7; border-radius: 0.75rem; background: rgba(255, 255, 255, 0.55); padding: 0.9rem 1rem; color: #173b35; outline: none; transition: border-color 160ms ease, box-shadow 160ms ease, background 160ms ease; }
        .form-field::placeholder { color: #a6aea8; }
        .form-field:focus { border-color: #173b35; background: #fff; box-shadow: 0 0 0 4px rgba(215, 243, 107, 0.35); }
        .grain { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.12'/%3E%3C/svg%3E"); }
      `}</style>
    </main>
  );
}
