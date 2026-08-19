import React, { useState } from "react";
import { StudentProfile, GradeLevel, Gender } from "../types";
import { sound } from "../utils/audio";
import { X, Check, User, ShieldCheck } from "lucide-react";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onSave: (updated: StudentProfile) => void;
}

const AVATAR_OPTIONS = ["🌱", "🚀", "🦁", "🦊", "🐬", "🦄", "⭐", "🌺", "🐯", "🦉", "🎨", "⚽"];
const CLASSES_BY_GRADE: Record<GradeLevel, string[]> = {
  6: ["6A1", "6A2", "6A3", "6A4", "6-FPT1", "6-FPT2"],
  7: ["7A1", "7A2", "7A3", "7A4", "7-FPT1", "7-FPT2"],
  8: ["8A1", "8A2", "8A3", "8A4", "8-FPT1", "8-FPT2"],
  9: ["9A1", "9A2", "9A3", "9A4", "9-FPT1", "9-FPT2"],
};

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSave,
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState(profile.name);
  const [grade, setGrade] = useState<GradeLevel>(profile.grade);
  const [className, setClassName] = useState(profile.className);
  const [gender, setGender] = useState<Gender>(profile.gender);
  const [avatar, setAvatar] = useState(profile.avatar);

  const handleGradeChange = (newGrade: GradeLevel) => {
    sound.playClick();
    setGrade(newGrade);
    if (!CLASSES_BY_GRADE[newGrade].includes(className)) {
      setClassName(CLASSES_BY_GRADE[newGrade][0]);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playCorrect();
    onSave({
      ...profile,
      name: name.trim() || "Học sinh FPT",
      grade,
      className,
      gender,
      avatar,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header - FPT Navy & Orange Palette */}
        <div className="bg-[#00529C] px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-xl backdrop-blur-xs">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg tracking-tight">Hồ Sơ Học Sinh GROW</h3>
              <p className="text-xs text-sky-200 font-medium">Cá nhân hóa trải nghiệm theo độ tuổi</p>
            </div>
          </div>
          <button
            id="close-profile-modal"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors text-white focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSave} className="p-6 space-y-5 overflow-y-auto">
          {/* Avatar Choice */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Chọn Avatar biểu tượng
            </label>
            <div className="grid grid-cols-6 gap-2">
              {AVATAR_OPTIONS.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    sound.playClick();
                    setAvatar(item);
                  }}
                  className={`h-11 rounded-2xl text-xl flex items-center justify-center transition-all ${
                    avatar === item
                      ? "bg-orange-100 border-2 border-[#F27123] scale-105 shadow-sm"
                      : "bg-slate-100 border border-slate-200 hover:bg-slate-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Student Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Họ và tên / Biệt danh của em
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Nguyễn Minh Anh, Lê Đức..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#F27123] text-sm font-medium text-slate-800"
            />
          </div>

          {/* Grade Level */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Khối lớp hiện tại (6 – 9)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {([6, 7, 8, 9] as GradeLevel[]).map((g) => (
                <button
                  type="button"
                  key={g}
                  onClick={() => handleGradeChange(g)}
                  className={`py-2.5 rounded-xl font-bold text-sm transition-all flex flex-col items-center justify-center gap-0.5 ${
                    grade === g
                      ? "bg-[#F27123] text-white shadow-md shadow-orange-500/25 scale-[1.02]"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <span>Lớp {g}</span>
                  <span className="text-[10px] font-normal opacity-90">
                    {g === 6 ? "11-12t" : g === 7 ? "12-13t" : g === 8 ? "13-14t" : "14-15t"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Class */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Lớp học tại trường
            </label>
            <select
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#F27123] text-sm font-medium text-slate-800 bg-white"
            >
              {CLASSES_BY_GRADE[grade].map((cls) => (
                <option key={cls} value={cls}>
                  Lớp {cls} (THCS FPT)
                </option>
              ))}
            </select>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Giới tính (Khoa học & Tự nhiên)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: "nam", label: "Nam 👦" },
                { val: "nu", label: "Nữ 👧" },
                { val: "khac", label: "Khác / Giữ kín 🌟" },
              ].map((item) => (
                <button
                  type="button"
                  key={item.val}
                  onClick={() => {
                    sound.playClick();
                    setGender(item.val as Gender);
                  }}
                  className={`py-2 px-2 rounded-xl text-xs font-bold transition-all ${
                    gender === item.val
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Privacy Note */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-2xl flex items-start gap-2.5 text-xs text-blue-800">
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <p>
              Mọi dữ liệu học tập và câu hỏi tâm sự tại <strong>GROW</strong> đều được bảo mật an toàn,
              không phán xét, hướng tới xây dựng một không gian giáo dục tích cực.
            </p>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button
              id="save-profile-btn"
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#F27123] hover:bg-[#e06217] text-white font-black text-sm shadow-md shadow-orange-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Lưu & Bắt đầu Khám phá</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
