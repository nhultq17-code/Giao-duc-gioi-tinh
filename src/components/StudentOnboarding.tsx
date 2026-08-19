import React, { useState } from "react";
import { StudentProfile, GradeLevel, Gender } from "../types";
import { sound } from "../utils/audio";
import {
  Sparkles,
  User,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  Gamepad2,
  BookOpen,
  Heart,
  Check,
} from "lucide-react";

interface StudentOnboardingProps {
  onComplete: (profile: StudentProfile) => void;
}

const AVATARS = ["🌱", "🚀", "🦁", "🦊", "🐬", "🦄", "⭐", "🌺", "🐯", "🦉", "🎨", "⚽"];

const CLASSES_BY_GRADE: Record<GradeLevel, string[]> = {
  6: ["6A1", "6A2", "6A3", "6A4", "6-FPT1", "6-FPT2"],
  7: ["7A1", "7A2", "7A3", "7A4", "7-FPT1", "7-FPT2"],
  8: ["8A1", "8A2", "8A3", "8A4", "8-FPT1", "8-FPT2"],
  9: ["9A1", "9A2", "9A3", "9A4", "9-FPT1", "9-FPT2"],
};

export const StudentOnboarding: React.FC<StudentOnboardingProps> = ({ onComplete }) => {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState<GradeLevel>(7);
  const [className, setClassName] = useState("7A1");
  const [gender, setGender] = useState<Gender>("nam");
  const [avatar, setAvatar] = useState("🌱");
  const [errorMsg, setErrorMsg] = useState("");

  const handleGradeSelect = (g: GradeLevel) => {
    sound.playClick();
    setGrade(g);
    setClassName(CLASSES_BY_GRADE[g][0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("Vui lòng nhập họ và tên hoặc biệt danh của em để tham gia!");
      sound.playWrong();
      return;
    }

    sound.playVictory();
    const newProfile: StudentProfile = {
      name: name.trim(),
      grade,
      className,
      gender,
      avatar,
      exp: 0,
      level: 1,
      streak: 1,
      completedTopics: [],
      unlockedBadges: [],
      gameHighScores: {},
      soundEnabled: true,
    };

    onComplete(newProfile);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-2xl bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-[#00529C] to-[#003d75] p-6 sm:p-8 text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#F27123] text-white text-xs font-black uppercase tracking-wider shadow-sm">
                  GROW • FPT Education
                </span>
                <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold text-sky-100">
                  THCS Lớp 6 – 9
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Chào mừng em đến với GROW 🚀
              </h1>
              <p className="text-xs sm:text-sm text-sky-100 font-normal">
                Nhập thông tin học sinh để cá nhân hóa bài học & tham gia Đấu trường Mini-Games
              </p>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-[#F27123] text-white flex items-center justify-center text-3xl font-black shadow-lg shadow-orange-500/30 shrink-0 self-start sm:self-auto">
              {avatar}
            </div>
          </div>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          {errorMsg && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl text-xs sm:text-sm text-rose-700 font-bold flex items-center gap-2 animate-shake">
              <span>⚠️</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 1. Student Name */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-slate-800 uppercase tracking-wider">
              1. Họ và tên học sinh <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
                placeholder="Nhập họ tên của em (Ví dụ: Nguyễn Minh Anh, Lê Gia Bảo...)"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#F27123] focus:outline-none text-sm font-semibold text-slate-900 placeholder:text-slate-400 transition-all"
              />
              <User className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* 2. Grade Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-slate-800 uppercase tracking-wider">
              2. Chọn khối lớp của em
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {([6, 7, 8, 9] as GradeLevel[]).map((g) => (
                <button
                  type="button"
                  key={g}
                  onClick={() => handleGradeSelect(g)}
                  className={`p-3 rounded-2xl border-2 font-bold text-sm transition-all flex flex-col items-center justify-center gap-0.5 ${
                    grade === g
                      ? "bg-orange-50 border-[#F27123] text-[#F27123] shadow-xs scale-[1.02]"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span className="text-base font-black">Khối {g}</span>
                  <span className="text-[11px] font-normal text-slate-500">
                    {g === 6 ? "11–12 tuổi" : g === 7 ? "12–13 tuổi" : g === 8 ? "13–14 tuổi" : "14–15 tuổi"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Class & Gender */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Class */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-slate-800 uppercase tracking-wider">
                3. Lớp học tại trường
              </label>
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#F27123] focus:outline-none text-sm font-semibold text-slate-900 bg-white"
              >
                {CLASSES_BY_GRADE[grade].map((cls) => (
                  <option key={cls} value={cls}>
                    Lớp {cls} (THCS FPT)
                  </option>
                ))}
              </select>
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-slate-800 uppercase tracking-wider">
                4. Giới tính
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { val: "nam", label: "Nam 👦" },
                  { val: "nu", label: "Nữ 👧" },
                  { val: "khac", label: "Khác 🌟" },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.val}
                    onClick={() => {
                      sound.playClick();
                      setGender(item.val as Gender);
                    }}
                    className={`py-2.5 px-2 rounded-xl text-xs font-bold border-2 transition-all ${
                      gender === item.val
                        ? "bg-[#00529C] border-[#00529C] text-white shadow-xs"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Avatar Choice */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-slate-800 uppercase tracking-wider">
              5. Chọn Avatar đại diện
            </label>
            <div className="grid grid-cols-6 gap-2">
              {AVATARS.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    sound.playClick();
                    setAvatar(item);
                  }}
                  className={`h-12 rounded-2xl text-2xl flex items-center justify-center transition-all ${
                    avatar === item
                      ? "bg-orange-100 border-2 border-[#F27123] scale-110 shadow-sm"
                      : "bg-slate-50 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Security & Privacy Commitment */}
          <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-2xl flex items-start gap-3 text-xs text-blue-900">
            <ShieldCheck className="w-5 h-5 text-[#00529C] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Cam kết FPT Education:</strong> Mọi thông tin, câu hỏi và tiến trình học tập của em
              được bảo mật an toàn, môi trường học cởi mở, văn minh và hoàn toàn không phán xét.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-[#F27123] hover:bg-[#e06217] text-white font-black text-base shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 group active:scale-[0.99]"
          >
            <span>Vào Học & Trải Nghiệm Ngay</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>

      {/* Footer Info */}
      <p className="text-xs text-slate-500 mt-4 text-center">
        GROW © 2026 • “Trải nghiệm để Trưởng thành” • Tổng đài Quốc gia Bảo vệ Trẻ em: <strong>111</strong>
      </p>
    </div>
  );
};
