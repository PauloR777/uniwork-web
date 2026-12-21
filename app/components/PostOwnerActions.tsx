'use client';

import { useState } from 'react';
import type { JobRecord } from '@/types';
// อย่าลืมเช็ก path import ให้ตรงกับโฟลเดอร์ใหม่ของคุณนะครับ
import { deleteJob, updateJob } from '../actions/jobs';

export default function PostOwnerActions({ job }: { job: JobRecord }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ป้องกัน Error กรณี job โหลดไม่ทัน
  if (!job) return null;

  // 🔴 วิธีแก้บั๊ก form action return void (ตามข้อความในรูปของคุณ)
  // เราจะสร้างฟังก์ชันแยกออกมารับค่า แล้วค่อยส่งไปให้ Server Action อีกที
  const handleUpdate = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      await updateJob(job._id, formData);
      setIsEditing(false);
    } catch (error) {
      console.error("เกิดข้อผิดพลาดในการอัปเดต:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('ลบโพสต์นี้เลยไหม? ลบแล้วกู้คืนไม่ได้นะ')) {
      await deleteJob(job._id);
    }
  };

  // โหมดกำลังแก้ไข (Edit Mode)
  if (isEditing) {
    return (
      <div className="mt-4 p-5 bg-amber-50/60 border border-amber-200 rounded-2xl shadow-inner transition-all duration-300">
        <div className="flex items-center gap-2 mb-4 border-b border-amber-200/60 pb-2">
          <span className="text-amber-700 font-bold text-sm">✏️ อัปเดตโพสต์ของเรา</span>
        </div>

        <form action={handleUpdate} className="flex flex-col gap-3.5">
          {/* แถวที่ 1: หัวข้องาน และ สถานที่ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-black text-slate-500 mb-1 tracking-widest uppercase">หัวข้องาน</label>
              <input name="title" defaultValue={job.title} required className="w-full text-sm font-semibold border border-amber-200 rounded-xl p-2.5 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 bg-white" />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-500 mb-1 tracking-widest uppercase">สถานที่</label>
              <input name="location" defaultValue={job.location} required className="w-full text-sm font-semibold border border-amber-200 rounded-xl p-2.5 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 bg-white" />
            </div>
          </div>

          {/* แถวที่ 2: รายละเอียด (Textarea) */}
          <div>
            <label className="block text-[10px] font-black text-slate-500 mb-1 tracking-widest uppercase">รายละเอียด</label>
            <textarea name="desc" defaultValue={job.desc} required rows={3} className="w-full text-sm font-medium border border-amber-200 rounded-xl p-2.5 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 bg-white resize-none"></textarea>
          </div>

          {/* แถวที่ 3: ราคา, เบอร์โทร (ตัวปัญหาที่หายไป), วิธีจ่ายเงิน */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-[10px] font-black text-slate-500 mb-1 tracking-widest uppercase">ค่าจ้าง (฿)</label>
              <input name="price" type="number" defaultValue={job.price} required className="w-full text-sm font-black text-emerald-600 border border-amber-200 rounded-xl p-2.5 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 bg-white" />
            </div>
            
            {/* 🔴 ดึงเบอร์เดิมมาโชว์ตรงนี้ด้วย defaultValue={job.contact} */}
            <div>
              <label className="block text-[10px] font-black text-red-500 mb-1 tracking-widest uppercase">เบอร์ติดต่อ</label>
              <input 
                name="contact" 
                type="tel" 
                defaultValue={job.contact} 
                required 
                maxLength={10} 
                minLength={10} 
                pattern="^0[0-9]{9}$" 
                className="w-full text-sm font-bold border border-amber-200 rounded-xl p-2.5 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 bg-white" 
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-500 mb-1 tracking-widest uppercase">วิธีจ่ายเงิน</label>
              <select name="payment" defaultValue={job.payment} className="w-full text-sm font-bold border border-amber-200 rounded-xl p-2.5 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 bg-white cursor-pointer">
                <option value="เงินสด">💵 เงินสด</option>
                <option value="ออนไลน์">📱 โอนผ่านแอป</option>
                <option value="เลี้ยงข้าว">🧋 เลี้ยงน้ำ/ข้าว</option>
              </select>
            </div>
          </div>

          {/* ปุ่มบันทึก / ยกเลิก */}
          <div className="flex gap-2 mt-2">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold py-2.5 rounded-xl transition-all active:scale-95 shadow-sm disabled:opacity-50 text-sm"
            >
              {isSubmitting ? 'กำลังบันทึก...' : '💾 บันทึกการแก้ไข'}
            </button>
            <button 
              type="button" 
              onClick={() => setIsEditing(false)} 
              disabled={isSubmitting}
              className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-600 font-bold py-2.5 rounded-xl transition-all active:scale-95 shadow-sm text-sm"
            >
              ❌ ยกเลิก
            </button>
          </div>
        </form>
      </div>
    );
  }

  // โหมดแสดงผลปกติ (ปุ่ม แก้ไข / ลบ)
  return (
    <div className="flex gap-3 mt-5 pt-5 border-t border-slate-100">
      <button 
        onClick={() => setIsEditing(true)}
        className="flex-1 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold py-3 rounded-xl transition-all text-sm border border-amber-200/60 shadow-sm active:scale-95 flex items-center justify-center gap-2"
      >
        <span>✏️</span> แก้โพสต์
      </button>
      <button 
        onClick={handleDelete}
        className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 font-bold py-3 rounded-xl transition-all text-sm border border-red-100 shadow-sm active:scale-95 flex items-center justify-center gap-2"
      >
        <span>🗑️</span> ลบโพสต์
      </button>
    </div>
  );
}
