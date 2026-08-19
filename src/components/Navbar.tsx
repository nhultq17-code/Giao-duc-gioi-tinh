import React from "react";
import { StudentProfile, NavigationTab } from "../types";
import { sound } from "../utils/audio";
import {
  Flame,
  Volume2,
  VolumeX,
  User,
  LayoutDashboard,
  Gamepad2,
  BookOpen,
  Trophy,
  MessageCircleQuestion,
  Home,
  GraduationCap,
  UserPlus,
} from "lucide-react";

interface NavbarProps {
  profile: StudentProfile;
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  onOpenProfile: () => void;
  onSwitchStudent: () => void;
  isSoundMuted: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  activeTab,
  onTabChange,
  onOpenProfile,
  onSwitchStudent,
  isSoundMuted,
  onToggleSound,
}) => {
  const handleNavClick = (tab: NavigationTab) => {
    sound.playClick();
    onTabChange(tab);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-2">
          {/* Logo & Brand - Vibrant Palette Signature */}
          <button
            id="nav-logo-btn"
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 bg-[#F27123] rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-xl">G</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#00529C]">
                  GROW <span className="text-slate-400 font-normal text-base sm:text-lg">| Education</span>
                </h1>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 hidden sm:block font-medium">
                “Trải nghiệm để Trưởng thành” • THCS FPT
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
            <button
              id="nav-home-btn"
              onClick={() => handleNavClick("home")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === "home"
                  ? "bg-orange-50 text-[#F27123] shadow-xs border border-orange-100"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium"
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Trang chủ</span>
            </button>

            <button
              id="nav-topics-btn"
              onClick={() => handleNavClick("topics")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === "topics"
                  ? "bg-orange-50 text-[#F27123] shadow-xs border border-orange-100"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Lộ trình bài học</span>
            </button>

            <button
              id="nav-games-btn"
              onClick={() => handleNavClick("games")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === "games"
                  ? "bg-orange-50 text-[#F27123] shadow-xs border border-orange-100"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium"
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Mini-Games</span>
              <span className="text-[10px] bg-[#F27123] text-white px-1.5 py-0.5 rounded-full font-black">
                6
              </span>
            </button>

            <button
              id="nav-leaderboard-btn"
              onClick={() => handleNavClick("leaderboard")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === "leaderboard"
                  ? "bg-orange-50 text-[#F27123] shadow-xs border border-orange-100"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium"
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Thành tích</span>
            </button>

            <button
              id="nav-mailbox-btn"
              onClick={() => handleNavClick("mailbox")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === "mailbox"
                  ? "bg-orange-50 text-[#F27123] shadow-xs border border-orange-100"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium"
              }`}
            >
              <MessageCircleQuestion className="w-4 h-4" />
              <span>Hòm thư</span>
            </button>

            <button
              id="nav-teacher-btn"
              onClick={() => handleNavClick("teacher")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === "teacher"
                  ? "bg-[#00529C] text-white shadow-xs"
                  : "text-[#00529C] bg-blue-50/70 hover:bg-blue-100/70"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard GV</span>
            </button>
          </nav>

          {/* Right Action & Profile Stats */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Sound Toggle */}
            <button
              id="btn-sound-toggle"
              onClick={onToggleSound}
              title={!isSoundMuted ? "Tắt âm thanh" : "Bật âm thanh"}
              className="p-2 sm:p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors focus:outline-none"
            >
              {!isSoundMuted ? (
                <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#F27123]" />
              ) : (
                <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
              )}
            </button>

            {/* Streak Pill */}
            <div className="flex items-center gap-1.5 bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100 text-xs font-bold">
              <Flame className="w-4 h-4 text-[#F27123] fill-[#F27123] animate-pulse" />
              <span className="text-orange-600">{profile.streak} Ngày</span>
            </div>

            {/* Switch / Change Student Button */}
            <button
              id="btn-switch-student"
              onClick={() => {
                sound.playClick();
                onSwitchStudent();
              }}
              title="Đổi học sinh / Nhập lại họ tên & lớp"
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
            >
              <UserPlus className="w-3.5 h-3.5 text-[#00529C]" />
              <span>Đổi Học Sinh</span>
            </button>

            {/* Level & Profile Button */}
            <button
              id="btn-open-profile"
              onClick={() => {
                sound.playClick();
                onOpenProfile();
              }}
              className="flex items-center gap-2.5 pl-2 sm:pl-3 border-l border-slate-200 focus:outline-none group text-left"
            >
              <div className="text-right hidden sm:block">
                <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight group-hover:text-[#F27123] transition-colors">
                  {profile.name}
                </p>
                <p className="text-[10px] text-slate-500 font-medium">
                  {profile.className} • Khối {profile.grade}
                </p>
              </div>

              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-50 border-2 border-white shadow-sm flex items-center justify-center text-[#00529C] font-bold text-xs sm:text-sm">
                {profile.avatar || "🌱"}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden flex items-center justify-around py-2 px-2 border-t border-slate-200 bg-white">
        <button
          onClick={() => handleNavClick("home")}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
            activeTab === "home" ? "text-[#F27123]" : "text-slate-500"
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Trang chủ</span>
        </button>
        <button
          onClick={() => handleNavClick("topics")}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
            activeTab === "topics" ? "text-[#F27123]" : "text-slate-500"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Bài học</span>
        </button>
        <button
          onClick={() => handleNavClick("games")}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
            activeTab === "games" ? "text-[#F27123]" : "text-slate-500"
          }`}
        >
          <Gamepad2 className="w-4 h-4" />
          <span>Mini-Games</span>
        </button>
        <button
          onClick={() => handleNavClick("leaderboard")}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
            activeTab === "leaderboard" ? "text-[#F27123]" : "text-slate-500"
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Thành tích</span>
        </button>
        <button
          onClick={() => handleNavClick("mailbox")}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
            activeTab === "mailbox" ? "text-[#F27123]" : "text-slate-500"
          }`}
        >
          <MessageCircleQuestion className="w-4 h-4" />
          <span>Hòm thư</span>
        </button>
        <button
          onClick={() => handleNavClick("teacher")}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
            activeTab === "teacher" ? "text-[#00529C]" : "text-slate-500"
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Giáo viên</span>
        </button>
      </div>
    </header>
  );
};
