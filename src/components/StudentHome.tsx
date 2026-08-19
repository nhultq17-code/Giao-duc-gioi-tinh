import React, { useState } from "react";
import { StudentProfile, GradeLevel, TopicItem } from "../types";
import { TOPICS_DATA } from "../data/curriculumData";
import { sound } from "../utils/audio";
import {
  Sparkles,
  Gamepad2,
  PhoneCall,
  SmilePlus,
  Zap,
  CheckCheck,
  Link2,
  GitFork,
  ArrowRight,
  BookOpen,
} from "lucide-react";

interface StudentHomeProps {
  profile: StudentProfile;
  onSelectTopic: (topic: TopicItem) => void;
  onOpenGames: () => void;
  onLaunchGame: (gameId: string) => void;
  onOpenMailbox: () => void;
}

export const StudentHome: React.FC<StudentHomeProps> = ({
  profile,
  onSelectTopic,
  onOpenGames,
  onLaunchGame,
  onOpenMailbox,
}) => {
  const [selectedGradeTab, setSelectedGradeTab] = useState<GradeLevel>(profile.grade);

  const filteredTopics = TOPICS_DATA.filter((t) => t.grade === selectedGradeTab);

  const currentLevel = Math.floor(profile.exp / 300) + 1;
  const expInCurrentLevel = profile.exp % 300;
  const progressPercent = Math.min(100, Math.round((expInCurrentLevel / 300) * 100));

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Top Section: Hero Welcome & Level Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Main Welcome Hero */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white border-2 border-slate-100 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-orange-50 text-[#F27123] border border-orange-100 text-xs font-black uppercase tracking-wider">
                THCS FPT Education
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-50 text-[#00529C] text-xs font-bold">
                Khối {profile.grade} • Lớp {profile.className}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              Chào <span className="text-[#F27123]">{profile.name}</span>! Lộ trình cùng{" "}
              <span className="text-[#00529C]">GROW</span> 🚀
            </h1>

            <p className="text-sm text-slate-600 font-normal leading-relaxed max-w-2xl">
              Nội dung chuẩn khoa học, phù hợp lứa tuổi, không phán xét. Học sinh học qua bài học
              trực quan, 6 mini-game tương tác và tự tin bảo vệ ranh giới bản thân.
            </p>
          </div>

          {/* Quick Actions Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                sound.playClick();
                onOpenGames();
              }}
              className="px-5 py-2.5 rounded-2xl bg-[#F27123] hover:bg-[#e06217] text-white font-bold text-sm shadow-md shadow-orange-500/20 transition-all flex items-center gap-2"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Đấu Trường 6 Mini-Games</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                onOpenMailbox();
              }}
              className="px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all flex items-center gap-2"
            >
              <SmilePlus className="w-4 h-4 text-[#00529C]" />
              <span>Hòm Thư Tâm Sự & AI</span>
            </button>
          </div>
        </div>

        {/* Level & Current Progress Card - Vibrant Blue Palette */}
        <div className="lg:col-span-4 p-6 sm:p-7 rounded-3xl bg-[#00529C] text-white shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-200">
                Cấp độ hiện tại
              </span>
              <span className="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-bold">
                {profile.streak} ngày streak 🔥
              </span>
            </div>

            <div className="flex items-baseline justify-between mb-2">
              <span className="text-3xl font-black italic tracking-tight">LV. {currentLevel}</span>
              <span className="text-xs text-sky-100 font-semibold">
                {profile.exp} / {currentLevel * 300} EXP
              </span>
            </div>

            <div className="w-full bg-black/20 h-2.5 rounded-full overflow-hidden mb-4">
              <div
                className="bg-gradient-to-r from-amber-300 to-orange-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p className="text-xs text-sky-100 leading-relaxed">
              Hoàn thành các bài học và mini-game để nhận thêm EXP và thăng hạng danh hiệu!
            </p>
          </div>

          <div className="pt-4 mt-4 border-t border-white/15 flex items-center justify-between text-xs text-white/90">
            <span>Bài đã học: <strong>{profile.completedTopics.length} bài</strong></span>
            <span className="font-bold text-amber-300">“Trải nghiệm để Trưởng thành”</span>
          </div>
        </div>
      </div>

      {/* Curriculum Roadmaps & Topics */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Lộ trình bài học Khối {selectedGradeTab}
            </h2>
            <p className="text-sm text-slate-500">
              Dành cho độ tuổi {selectedGradeTab === 6 ? "11-12" : selectedGradeTab === 7 ? "12-13" : selectedGradeTab === 8 ? "13-14" : "14-15"} • Nội dung khoa học & cởi mở
            </p>
          </div>

          {/* Grade Selector Switcher */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200 self-start">
            {([6, 7, 8, 9] as GradeLevel[]).map((g) => (
              <button
                key={g}
                onClick={() => {
                  sound.playClick();
                  setSelectedGradeTab(g);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  selectedGradeTab === g
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-900 font-medium"
                }`}
              >
                Khối {g} {g === profile.grade && "★"}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Topic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic, index) => {
            const isDone = profile.completedTopics.includes(topic.id);

            let iconBg = "bg-orange-100 text-[#F27123]";
            let borderHover = "hover:border-orange-200";
            let tagColor = "text-[#F27123] bg-orange-50";

            if (index % 3 === 1) {
              iconBg = "bg-blue-100 text-[#00529C]";
              borderHover = "hover:border-blue-200";
              tagColor = "text-[#00529C] bg-blue-50";
            } else if (index % 3 === 2) {
              iconBg = "bg-emerald-100 text-emerald-600";
              borderHover = "hover:border-emerald-200";
              tagColor = "text-emerald-600 bg-emerald-50";
            }

            return (
              <div
                key={topic.id}
                className={`bg-white border-2 border-slate-100 p-6 rounded-3xl shadow-sm ${borderHover} transition-all group flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-3">
                  <div
                    className={`w-12 h-12 ${iconBg} rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}
                  >
                    {topic.icon || "🌱"}
                  </div>

                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#F27123] transition-colors leading-snug">
                    {topic.title}
                  </h3>

                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                    {topic.shortDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className={`text-xs font-bold ${tagColor} px-2.5 py-1 rounded-md`}>
                    {isDone ? "Đã hoàn thành ✓" : `+${topic.expReward} EXP`}
                  </span>

                  <button
                    onClick={() => {
                      sound.playClick();
                      onSelectTopic(topic);
                    }}
                    className={
                      isDone
                        ? "text-[#00529C] font-bold text-sm hover:underline"
                        : "bg-[#00529C] hover:bg-[#003d75] text-white px-4 py-1.5 rounded-xl text-sm font-bold shadow-sm transition-all"
                    }
                  >
                    {isDone ? "Xem lại →" : "Học ngay"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mini-Games Arena & Class Leaderboard Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Đấu trường Mini-Games (Vibrant Palette 4-Box Arena) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 flex flex-col shadow-sm justify-between space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-xl flex items-center gap-2 text-slate-900">
              <span className="w-8 h-8 bg-purple-100 rounded-xl flex items-center justify-center text-lg">
                🕹️
              </span>
              <span>Đấu trường Mini-game (Bấm để chơi ngay)</span>
            </h3>
            <button
              onClick={() => {
                sound.playClick();
                onOpenGames();
              }}
              className="text-[#00529C] text-sm font-bold hover:underline"
            >
              Xem tất cả 6 game →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* 1. Quiz Nhanh */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onLaunchGame("quiz");
              }}
              className="bg-gradient-to-br from-orange-400 to-orange-500 p-4 rounded-2xl text-white flex items-center gap-4 cursor-pointer hover:brightness-105 hover:scale-[1.01] transition-all shadow-sm text-left focus:outline-none"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl shrink-0">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-base">Quiz Nhanh</p>
                <p className="text-xs opacity-90">+50 EXP / Chơi ngay</p>
              </div>
            </button>

            {/* 2. Đúng / Sai */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onLaunchGame("true_false");
              }}
              className="bg-gradient-to-br from-emerald-400 to-emerald-500 p-4 rounded-2xl text-white flex items-center gap-4 cursor-pointer hover:brightness-105 hover:scale-[1.01] transition-all shadow-sm text-left focus:outline-none"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl shrink-0">
                <CheckCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-base">Đúng / Sai: Thật Hay Đồn</p>
                <p className="text-xs opacity-90">+30 EXP / Chơi ngay</p>
              </div>
            </button>

            {/* 3. Ghép đôi */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onLaunchGame("match");
              }}
              className="bg-gradient-to-br from-blue-400 to-blue-500 p-4 rounded-2xl text-white flex items-center gap-4 cursor-pointer hover:brightness-105 hover:scale-[1.01] transition-all shadow-sm text-left focus:outline-none"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl shrink-0">
                <Link2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-base">Ghép Đôi Khái Niệm</p>
                <p className="text-xs opacity-90">+100 EXP / Chơi ngay</p>
              </div>
            </button>

            {/* 4. Tình huống */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onLaunchGame("scenario");
              }}
              className="bg-gradient-to-br from-purple-400 to-purple-500 p-4 rounded-2xl text-white flex items-center gap-4 cursor-pointer hover:brightness-105 hover:scale-[1.01] transition-all shadow-sm text-left focus:outline-none"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl shrink-0">
                <GitFork className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-base">Tình Huống Ứng Xử</p>
                <p className="text-xs opacity-90">+150 EXP / Chơi ngay</p>
              </div>
            </button>
          </div>
        </div>

        {/* Class Leaderboard Widget (Bảng Vàng Lớp) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold mb-4 flex items-center gap-2 text-slate-900">
              <span>🏅</span>
              <span>Bảng vàng Lớp {profile.className}</span>
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="font-black text-[#F27123]">01</span>
                  <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-white text-xs font-bold">
                    LĐ
                  </div>
                  <span className="text-sm font-bold text-slate-800">Lê Đức</span>
                </div>
                <span className="text-xs font-bold text-[#F27123]">4,200 EXP</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="font-black text-slate-300">02</span>
                  <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center text-white text-xs font-bold">
                    HT
                  </div>
                  <span className="text-sm font-bold text-slate-800">Hà Thu</span>
                </div>
                <span className="text-xs font-bold text-slate-600">3,950 EXP</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl border border-orange-100 bg-orange-50/60">
                <div className="flex items-center gap-3">
                  <span className="font-black text-orange-400">12</span>
                  <div className="w-8 h-8 rounded-full bg-[#00529C] flex items-center justify-center text-white text-xs font-bold">
                    {profile.avatar}
                  </div>
                  <span className="text-sm font-bold text-slate-900">{profile.name} (Em)</span>
                </div>
                <span className="text-xs font-bold text-orange-600">{profile.exp} EXP</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 border-2 border-dashed border-slate-200 rounded-2xl text-center">
            <p className="text-xs text-slate-400 mb-1 font-medium">Thử thách tiếp theo</p>
            <p className="text-sm font-bold text-slate-700">
              Đua Vượt Chướng Ngại Vật cùng bạn bè lúc 20:00!
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Hotline Banner */}
      <div className="p-6 rounded-3xl bg-rose-600 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white shrink-0">
            <PhoneCall className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h3 className="font-black text-base sm:text-lg">
              Tổng Đài Quốc Gia Bảo Vệ Trẻ Em: 111 (Miễn phí 24/7)
            </h3>
            <p className="text-xs text-rose-100 font-medium">
              Bất cứ khi nào em hoặc bạn bè cảm thấy bị đe dọa, bắt nạt hoặc cần tư vấn tâm lý khẩn
              cấp, hãy gọi 111.
            </p>
          </div>
        </div>

        <a
          href="tel:111"
          className="px-5 py-2.5 rounded-2xl bg-white text-rose-600 font-black text-xs sm:text-sm hover:bg-rose-50 transition-all shadow-sm shrink-0 flex items-center gap-2"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Gọi 111 Ngay</span>
        </a>
      </div>
    </div>
  );
};
