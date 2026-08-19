import React, { useState, useEffect, useRef } from "react";
import { StudentProfile } from "../../types";
import { sound } from "../../utils/audio";
import {
  Award,
  RotateCcw,
  ShieldCheck,
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  Heart,
  Zap,
} from "lucide-react";
import confetti from "canvas-confetti";

interface ObstacleRunnerGameProps {
  profile: StudentProfile;
  onFinishGame: (pointsEarned: number, gameId: string) => void;
  onBackToHub: () => void;
}

interface ObstacleTrackItem {
  id: number;
  lane: 0 | 1 | 2; // 0: Left, 1: Center, 2: Right
  y: number; // 0 to 100%
  type: "good" | "bad";
  label: string;
  icon: string;
}

const GOOD_ITEMS = [
  { label: "Quy tắc 5 ngón tay", icon: "🛡️" },
  { label: "Hotline 111", icon: "📞" },
  { label: "Sự Đồng Thuận", icon: "🤝" },
  { label: "Vệ Sinh Cá Nhân", icon: "🧼" },
  { label: "Ngủ Đủ Giấc", icon: "🌙" },
];

const BAD_ITEMS = [
  { label: "Bẫy xin ảnh nhạy cảm", icon: "⚠️" },
  { label: "Chọc ghẹo cơ thể", icon: "🚫" },
  { label: "Áp lực xấu từ bạn", icon: "💥" },
  { label: "Đi vào nơi vắng vẻ", icon: "⛔" },
];

export const ObstacleRunnerGame: React.FC<ObstacleRunnerGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub,
}) => {
  const [lane, setLane] = useState<0 | 1 | 2>(1); // Player in middle lane
  const [items, setItems] = useState<ObstacleTrackItem[]>([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [distance, setDistance] = useState(0);

  const requestRef = useRef<number | null>(null);
  const lastSpawnRef = useRef<number>(0);
  const nextIdRef = useRef<number>(1);
  const laneRef = useRef(lane);
  const livesRef = useRef(lives);
  const scoreRef = useRef(score);

  laneRef.current = lane;
  livesRef.current = lives;
  scoreRef.current = score;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!gameStarted || isGameOver) return;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        sound.playClick();
        setLane((prev) => (prev > 0 ? ((prev - 1) as 0 | 1 | 2) : prev));
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        sound.playClick();
        setLane((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : prev));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameStarted, isGameOver]);

  // Main Game Loop
  useEffect(() => {
    if (!gameStarted || isGameOver) return;

    let lastTime = performance.now();

    const updateGame = (time: number) => {
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      setDistance((d) => {
        const nextDist = d + dt * 25;
        if (nextDist >= 500) {
          // Win condition after 500m
          endGame(true);
        }
        return nextDist;
      });

      // Spawn item every ~1.2s
      if (time - lastSpawnRef.current > 1200) {
        lastSpawnRef.current = time;
        const randomLane = Math.floor(Math.random() * 3) as 0 | 1 | 2;
        const isGood = Math.random() > 0.45;
        const sample = isGood
          ? GOOD_ITEMS[Math.floor(Math.random() * GOOD_ITEMS.length)]
          : BAD_ITEMS[Math.floor(Math.random() * BAD_ITEMS.length)];

        setItems((prev) => [
          ...prev,
          {
            id: nextIdRef.current++,
            lane: randomLane,
            y: -10,
            type: isGood ? "good" : "bad",
            label: sample.label,
            icon: sample.icon,
          },
        ]);
      }

      // Move items down and check collisions
      setItems((prev) => {
        const nextItems: ObstacleTrackItem[] = [];
        const currentLane = laneRef.current;

        for (const item of prev) {
          const newY = item.y + dt * 45; // speed

          // Collision detection near bottom (y between 75% and 90%)
          if (newY >= 75 && newY <= 90 && item.lane === currentLane) {
            if (item.type === "good") {
              sound.playCorrect();
              setScore((s) => s + 30);
            } else {
              sound.playWrong();
              setLives((l) => {
                const updated = l - 1;
                if (updated <= 0) {
                  endGame(false);
                }
                return updated;
              });
            }
            continue; // item consumed
          }

          if (newY < 105) {
            nextItems.push({ ...item, y: newY });
          }
        }
        return nextItems;
      });

      requestRef.current = requestAnimationFrame(updateGame);
    };

    requestRef.current = requestAnimationFrame(updateGame);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameStarted, isGameOver]);

  const endGame = (isWin: boolean) => {
    setIsGameOver(true);
    setGameStarted(false);
    if (isWin) {
      sound.playVictory();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
    } else {
      sound.playWrong();
    }
    const finalScore = scoreRef.current + (isWin ? 100 : 20);
    onFinishGame(finalScore, "runner");
  };

  const handleStart = () => {
    sound.playClick();
    setScore(0);
    setLives(3);
    setDistance(0);
    setItems([]);
    setLane(1);
    setIsGameOver(false);
    setGameStarted(true);
    lastSpawnRef.current = performance.now();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4 animate-in fade-in duration-200">
      {/* Header bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-xl bg-orange-100 text-orange-700 font-extrabold text-xs">
            Đường Đua Trưởng Thành
          </span>
          <span className="text-xs font-bold text-slate-500">
            Quãng đường: {Math.floor(distance)}m / 500m
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((heart) => (
              <Heart
                key={heart}
                className={`w-5 h-5 ${
                  heart <= lives ? "text-red-500 fill-red-500" : "text-slate-300"
                }`}
              />
            ))}
          </div>
          <div className="px-3 py-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 font-black text-xs sm:text-sm">
            {score} Điểm
          </div>
        </div>
      </div>

      {/* Main Track Stage */}
      <div className="relative h-[420px] sm:h-[480px] rounded-3xl bg-slate-900 overflow-hidden border-4 border-slate-800 shadow-2xl flex flex-col justify-between select-none">
        {/* Track Lanes */}
        <div className="absolute inset-0 grid grid-cols-3 divide-x-2 divide-dashed divide-slate-700">
          <div className="bg-slate-900/50" />
          <div className="bg-slate-900/70" />
          <div className="bg-slate-900/50" />
        </div>

        {/* Falling Items */}
        {items.map((item) => (
          <div
            key={item.id}
            className={`absolute flex flex-col items-center justify-center transition-all duration-75 ${
              item.lane === 0 ? "left-[16.6%]" : item.lane === 1 ? "left-[50%]" : "left-[83.3%]"
            } -translate-x-1/2`}
            style={{ top: `${item.y}%` }}
          >
            <div
              className={`p-2 rounded-2xl shadow-lg text-center flex flex-col items-center gap-0.5 ${
                item.type === "good"
                  ? "bg-emerald-500/90 text-white border border-emerald-300 ring-2 ring-emerald-400/50"
                  : "bg-rose-500/90 text-white border border-rose-300 ring-2 ring-rose-400/50"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-[10px] font-extrabold max-w-[85px] leading-tight line-clamp-1">
                {item.label}
              </span>
            </div>
          </div>
        ))}

        {/* Player Avatar */}
        <div
          className={`absolute bottom-6 transition-all duration-150 ${
            lane === 0 ? "left-[16.6%]" : lane === 1 ? "left-[50%]" : "left-[83.3%]"
          } -translate-x-1/2 flex flex-col items-center gap-1 z-20`}
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-400 border-2 border-white shadow-xl shadow-orange-500/50 flex items-center justify-center text-2xl animate-bounce">
            {profile.avatar || "🌱"}
          </div>
          <span className="text-[10px] font-black text-white bg-orange-600 px-2 py-0.5 rounded-full shadow-xs">
            {profile.name}
          </span>
        </div>

        {/* Start / Game Over Overlay */}
        {(!gameStarted || isGameOver) && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-6 text-center z-30 animate-in fade-in">
            <div className="max-w-sm space-y-4 text-white">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white shadow-lg">
                <Award className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-xl font-black">
                  {isGameOver ? "Kết Thúc Cuộc Đua!" : "Đường Đua Tri Thức An Toàn"}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  {isGameOver
                    ? `Em đã hoàn thành xuất sắc chặng đua và đạt ${score} Điểm!`
                    : "Thu thập các lá chắn màu xanh (Quy tắc 5 ngón tay, Hotline 111) và né tránh các cạm bẫy xấu!"}
                </p>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={handleStart}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-95 text-white font-extrabold text-sm shadow-md shadow-orange-500/30 flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{isGameOver ? "Chơi Lại" : "Bắt Đầu Chạy"}</span>
                </button>
                {isGameOver && (
                  <button
                    onClick={onBackToHub}
                    className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-sm transition-all"
                  >
                    Về Game Hub
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* On-screen Controls for Mobile & Tablet */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <button
          onClick={() => {
            sound.playClick();
            setLane((prev) => (prev > 0 ? ((prev - 1) as 0 | 1 | 2) : prev));
          }}
          className="py-4 rounded-2xl bg-slate-100 active:bg-slate-200 font-extrabold text-slate-800 text-sm flex items-center justify-center gap-2 shadow-xs border border-slate-300"
        >
          <ArrowLeft className="w-5 h-5 text-orange-600" />
          <span>Sang Trái (Phím A / ⬅️)</span>
        </button>

        <button
          onClick={() => {
            sound.playClick();
            setLane((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : prev));
          }}
          className="py-4 rounded-2xl bg-slate-100 active:bg-slate-200 font-extrabold text-slate-800 text-sm flex items-center justify-center gap-2 shadow-xs border border-slate-300"
        >
          <span>Sang Phải (Phím D / ➡️)</span>
          <ArrowRight className="w-5 h-5 text-orange-600" />
        </button>
      </div>
    </div>
  );
};
