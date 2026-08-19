import React, { useState } from "react";
import { StudentProfile } from "../types";
import { BADGES_DATA } from "../data/curriculumData";
import { sound } from "../utils/audio";
import {
  Award,
  Sparkles,
  Trophy,
  Users,
  ShieldCheck,
  HeartHandshake,
  SmilePlus,
  HandHeart,
  GlobeLock,
  Lock,
  CheckCircle,
} from "lucide-react";

interface LeaderboardBadgesProps {
  profile: StudentProfile;
}

interface StudentRankItem {
  id: string;
  name: string;
  className: string;
  grade: number;
  exp: number;
  avatar: string;
  badgesCount: number;
}

export const LeaderboardBadges: React.FC<LeaderboardBadgesProps> = ({ profile }) => {
  const [activeTab, setActiveTab] = useState<"badges" | "students" | "classes">("badges");

  const currentLevel = Math.floor(profile.exp / 300) + 1;

  // Class leaderboard data
  const classLeaderboard = [
    { className: "9A1", grade: 9, totalExp: 48600, avgExp: 1350, studentsCount: 36, rank: "01" },
    { className: "8A1", grade: 8, totalExp: 38400, avgExp: 1120, studentsCount: 34, rank: "02" },
    { className: "8A2", grade: 8, totalExp: 30360, avgExp: 920, studentsCount: 33, rank: "03" },
    { className: "7A1", grade: 7, totalExp: 22750, avgExp: 650, studentsCount: 35, rank: "04" },
    { className: "6A1", grade: 6, totalExp: 14280, avgExp: 420, studentsCount: 34, rank: "05" },
  ];

  // Student rankings
  const studentRankings: StudentRankItem[] = [
    { id: "s1", name: "Lê Đức", className: "8A1", grade: 8, exp: 4200, avatar: "🦁", badgesCount: 8 },
    { id: "s2", name: "Hà Thu", className: "8A1", grade: 8, exp: 3950, avatar: "🌺", badgesCount: 7 },
    { id: "s3", name: "Trần Bảo Ngọc", className: "9A1", grade: 9, exp: 2850, avatar: "🦄", badgesCount: 6 },
    { id: "s4", name: "Lê Minh Khang", className: "9A1", grade: 9, exp: 2490, avatar: "🚀", badgesCount: 5 },
    { id: "s5", name: profile.name, className: profile.className, grade: profile.grade, exp: profile.exp, avatar: profile.avatar, badgesCount: Math.max(1, Math.floor(profile.exp / 200)) },
    { id: "s6", name: "Vũ Tuấn Kiệt", className: "6A1", grade: 6, exp: 780, avatar: "⚽", badgesCount: 3 },
  ].sort((a, b) => b.exp - a.exp);

  const renderBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case "HeartHandshake":
        return <HeartHandshake className="w-6 h-6 text-white" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-white" />;
      case "SmilePlus":
        return <SmilePlus className="w-6 h-6 text-white" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-white" />;
      case "HandHeart":
        return <HandHeart className="w-6 h-6 text-white" />;
      case "GlobeLock":
        return <GlobeLock className="w-6 h-6 text-white" />;
      default:
        return <Award className="w-6 h-6 text-white" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner with Vibrant Palette styling */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="px-3 py-1 rounded-full bg-orange-50 text-[#F27123] border border-orange-100 text-xs font-black uppercase tracking-wider">
              Vinh Danh FPT Education
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Bảng Vàng Trưởng Thành <span className="text-[#00529C]">FPT</span>
          </h1>
          <p className="text-sm text-slate-600 font-normal max-w-xl">
            Tích lũy điểm EXP qua từng bài học, mở khóa huy hiệu danh giá và cùng cả lớp tiến bước!
          </p>
        </div>

        {/* Current Student Rank Highlight */}
        <div className="p-4 rounded-2xl bg-[#00529C] text-white flex items-center gap-4 text-center min-w-[220px] shadow-sm">
          <div className="w-12 h-12 rounded-full bg-white text-[#00529C] flex items-center justify-center text-2xl font-bold shadow-xs">
            {profile.avatar}
          </div>
          <div className="text-left">
            <p className="text-xs text-sky-200 font-bold uppercase truncate max-w-[120px]">
              {profile.name}
            </p>
            <p className="text-lg font-black text-amber-300">Cấp độ {currentLevel}</p>
            <p className="text-xs text-sky-100">{profile.exp} EXP Tích lũy</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => {
            sound.playClick();
            setActiveTab("badges");
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all ${
            activeTab === "badges"
              ? "bg-[#F27123] text-white shadow-sm"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Huy Hiệu Trưởng Thành ({BADGES_DATA.length})</span>
        </button>

        <button
          onClick={() => {
            sound.playClick();
            setActiveTab("students");
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all ${
            activeTab === "students"
              ? "bg-[#00529C] text-white shadow-sm"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Bảng Vàng Cá Nhân</span>
        </button>

        <button
          onClick={() => {
            sound.playClick();
            setActiveTab("classes");
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all ${
            activeTab === "classes"
              ? "bg-[#00529C] text-white shadow-sm"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Thi Đua Theo Lớp</span>
        </button>
      </div>

      {/* 1. BADGES TAB */}
      {activeTab === "badges" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-in fade-in duration-200">
          {BADGES_DATA.map((badge) => {
            const isUnlocked = profile.exp >= badge.requiredExp;

            return (
              <div
                key={badge.id}
                className={`p-6 rounded-3xl border-2 transition-all flex flex-col justify-between space-y-4 ${
                  isUnlocked
                    ? "bg-white border-slate-100 shadow-sm hover:border-orange-200"
                    : "bg-slate-50 border-slate-200 opacity-60"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${badge.color} flex items-center justify-center shadow-md shrink-0`}
                  >
                    {renderBadgeIcon(badge.icon)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-slate-900 text-base">
                        {badge.name}
                      </h3>
                      {isUnlocked && <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />}
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {badge.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-400">Yêu cầu: {badge.requiredExp} EXP</span>
                  {isUnlocked ? (
                    <span className="font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                      Đã mở khóa ✨
                    </span>
                  ) : (
                    <span className="font-semibold text-slate-500 flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Còn {badge.requiredExp - profile.exp} EXP</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 2. STUDENT RANKINGS TAB */}
      {activeTab === "students" && (
        <div className="bg-white rounded-3xl border-2 border-slate-100 shadow-sm overflow-hidden animate-in fade-in duration-200">
          <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-500 uppercase tracking-wider grid grid-cols-12 gap-2">
            <span className="col-span-2 text-center">Thứ hạng</span>
            <span className="col-span-5">Học Sinh</span>
            <span className="col-span-2 text-center">Lớp</span>
            <span className="col-span-3 text-right">Tổng EXP</span>
          </div>

          <div className="divide-y divide-slate-100">
            {studentRankings.map((student, idx) => {
              const isCurrent = student.id === "s5";
              const rankFormatted = (idx + 1).toString().padStart(2, "0");

              return (
                <div
                  key={student.id}
                  className={`p-4 sm:p-5 grid grid-cols-12 gap-2 items-center text-sm transition-colors ${
                    isCurrent ? "bg-orange-50/70 font-bold border-l-4 border-[#F27123]" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="col-span-2 flex justify-center">
                    <span className={`font-black text-sm ${idx === 0 ? "text-[#F27123]" : "text-slate-400"}`}>
                      {rankFormatted}
                    </span>
                  </div>

                  <div className="col-span-5 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-[#00529C]">
                      {student.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 leading-tight">
                        {student.name} {isCurrent && "(Em)"}
                      </p>
                      <p className="text-[11px] text-slate-400 font-medium">
                        Khối {student.grade} • {student.badgesCount} Huy hiệu
                      </p>
                    </div>
                  </div>

                  <div className="col-span-2 text-center">
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-xs">
                      {student.className}
                    </span>
                  </div>

                  <div className="col-span-3 text-right font-black text-[#F27123] text-sm sm:text-base">
                    {student.exp.toLocaleString()} EXP
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. CLASS LEADERBOARD TAB */}
      {activeTab === "classes" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {classLeaderboard.map((c) => (
              <div
                key={c.className}
                className="p-5 rounded-3xl bg-white border-2 border-slate-100 shadow-sm flex items-center justify-between hover:border-orange-200 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F27123] font-black text-xl flex items-center justify-center border border-orange-100">
                    {c.rank}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                      Lớp {c.className} (Khối {c.grade})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Sĩ số: {c.studentsCount} bạn • Trung bình: {c.avgExp} EXP/học sinh
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Tổng điểm lớp</p>
                  <p className="text-lg font-black text-[#00529C]">
                    {c.totalExp.toLocaleString()} EXP
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
