import React from "react";
import { StudentProfile } from "../types";
import { sound } from "../utils/audio";
import {
  Gamepad2,
  Zap,
  CheckCheck,
  Link2,
  GitFork,
  Flame,
  Layers,
  Sparkles,
  Play,
} from "lucide-react";

interface GameHubProps {
  profile: StudentProfile;
  onSelectGame: (gameId: string) => void;
}

interface GameDef {
  id: string;
  name: string;
  category: string;
  shortDesc: string;
  icon: React.ReactNode;
  bgGradient: string;
  badgeColor: string;
  expPerGame: string;
}

export const GameHub: React.FC<GameHubProps> = ({ profile, onSelectGame }) => {
  const games: GameDef[] = [
    {
      id: "quiz",
      name: "Quiz Nhanh Tri Thức",
      category: "Tốc độ & Trắc nghiệm",
      shortDesc: "Đua thời gian trả lời câu hỏi trắc nghiệm khoa học, kích hoạt chuỗi combo điểm thưởng!",
      icon: <Zap className="w-6 h-6 text-white" />,
      bgGradient: "from-orange-400 to-orange-500",
      badgeColor: "bg-orange-50 text-[#F27123]",
      expPerGame: "20 - 100 EXP",
    },
    {
      id: "true_false",
      name: "Đúng Hay Sai: Thật Hay Đồn?",
      category: "Lật tẩy hiểu lầm",
      shortDesc: "Phân biệt những tin đồn sai lệch về cơ thể dậy thì và nhận biết sự thật khoa học.",
      icon: <CheckCheck className="w-6 h-6 text-white" />,
      bgGradient: "from-emerald-400 to-emerald-500",
      badgeColor: "bg-emerald-50 text-emerald-700",
      expPerGame: "25 - 100 EXP",
    },
    {
      id: "match",
      name: "Ghép Đôi Khái Niệm",
      category: "Kết nối tri thức",
      shortDesc: "Nối chính xác các hormone, bộ phận sinh học, hotline cứu hộ và quy tắc an toàn.",
      icon: <Link2 className="w-6 h-6 text-white" />,
      bgGradient: "from-blue-400 to-blue-500",
      badgeColor: "bg-blue-50 text-[#00529C]",
      expPerGame: "30 - 120 EXP",
    },
    {
      id: "scenario",
      name: "Tình Huống Lựa Chọn",
      category: "Ứng xử thực tế",
      shortDesc: "Hóa thân vào tình huống thực tế của học sinh THCS để đưa ra quyết định an toàn, bản lĩnh.",
      icon: <GitFork className="w-6 h-6 text-white" />,
      bgGradient: "from-purple-400 to-purple-500",
      badgeColor: "bg-purple-50 text-purple-700",
      expPerGame: "50 - 150 EXP",
    },
    {
      id: "runner",
      name: "Đường Đua Kiến Thức",
      category: "Vượt chướng ngại vật",
      shortDesc: "Điều khiển nhân vật chạy trên 3 làn đường, thu thập lá chắn an toàn và né tránh cạm bẫy xấu!",
      icon: <Flame className="w-6 h-6 text-white" />,
      bgGradient: "from-rose-400 to-rose-500",
      badgeColor: "bg-rose-50 text-rose-700",
      expPerGame: "40 - 150 EXP",
    },
    {
      id: "memory",
      name: "Lật Thẻ Bí Mật",
      category: "Trí nhớ & Siêu năng lực",
      shortDesc: "Lật mở các cặp thẻ bí ẩn để khám phá bí quyết chăm sóc bản thân và bảo vệ ranh giới.",
      icon: <Layers className="w-6 h-6 text-white" />,
      bgGradient: "from-indigo-400 to-indigo-500",
      badgeColor: "bg-indigo-50 text-indigo-700",
      expPerGame: "40 - 120 EXP",
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Vibrant Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-orange-50 text-[#F27123] border border-orange-100 text-xs font-black uppercase tracking-wider">
              Đấu Trường Học Tập FPT
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#00529C] text-xs font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>6 Đấu trường tương tác</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Game Tương Tác: <span className="text-[#F27123]">Trải Nghiệm</span> Để <span className="text-[#00529C]">Trưởng Thành</span>
          </h1>

          <p className="text-sm text-slate-600 font-normal leading-relaxed">
            Học giáo dục giới tính qua trải nghiệm thực tế! Vừa chơi game giải trí, vừa tích lũy điểm EXP,
            mở khóa danh hiệu và trang bị kỹ năng sống vững vàng.
          </p>
        </div>

        <div className="bg-[#00529C] text-white p-4 rounded-2xl shrink-0 text-center min-w-[170px] shadow-sm">
          <p className="text-xs uppercase tracking-widest opacity-80 font-semibold mb-1">
            Tổng EXP Game
          </p>
          <p className="text-2xl font-black text-amber-300">
            {Object.values(profile.gameHighScores).reduce<number>((a, b) => a + (Number(b) || 0), 0)} EXP
          </p>
          <p className="text-[11px] text-sky-100 mt-0.5">Kỷ lục cá nhân</p>
        </div>
      </div>

      {/* Game Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((g) => {
          const highScore = profile.gameHighScores[g.id] || 0;

          return (
            <div
              key={g.id}
              className="bg-white rounded-3xl border-2 border-slate-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all duration-300 p-6 flex flex-col justify-between group space-y-4"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${g.bgGradient} flex items-center justify-center shadow-md shadow-orange-500/15 group-hover:scale-105 transition-transform`}
                  >
                    {g.icon}
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${g.badgeColor}`}>
                    {g.category}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-[#F27123] transition-colors leading-snug">
                    {g.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{g.shortDesc}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Kỷ lục</p>
                  <p className="text-xs font-black text-[#F27123]">
                    {highScore > 0 ? `${highScore} Điểm` : "Chưa chơi"}
                  </p>
                </div>

                <button
                  onClick={() => {
                    sound.playClick();
                    onSelectGame(g.id);
                  }}
                  className={`px-4 py-2 rounded-xl bg-gradient-to-r ${g.bgGradient} text-white font-bold text-xs sm:text-sm shadow-sm hover:brightness-105 transition-all flex items-center gap-1.5`}
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Chơi Ngay</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
