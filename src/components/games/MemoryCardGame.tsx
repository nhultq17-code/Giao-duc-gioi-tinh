import React, { useState, useEffect } from "react";
import { MemoryFactCard, StudentProfile } from "../../types";
import { MEMORY_FACT_CARDS } from "../../data/gamesData";
import { sound } from "../../utils/audio";
import {
  Sparkles,
  Award,
  RotateCcw,
  Moon,
  TrendingUp,
  ShieldAlert,
  UserCheck,
  PhoneCall,
  LifeBuoy,
  ThumbsUp,
  HeartHandshake,
  HelpCircle,
} from "lucide-react";
import confetti from "canvas-confetti";

interface MemoryCardGameProps {
  profile: StudentProfile;
  onFinishGame: (pointsEarned: number, gameId: string) => void;
  onBackToHub: () => void;
}

export const MemoryCardGame: React.FC<MemoryCardGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub,
}) => {
  const [cards, setCards] = useState<MemoryFactCard[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    // Shuffle cards
    const shuffled = [...MEMORY_FACT_CARDS].sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }, []);

  const handleCardClick = (card: MemoryFactCard) => {
    if (flippedIds.length === 2) return;
    if (flippedIds.includes(card.id) || matchedPairIds.includes(card.pairId)) return;

    sound.playFlip();
    const nextFlipped = [...flippedIds, card.id];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const firstCard = cards.find((c) => c.id === nextFlipped[0])!;
      const secondCard = card;

      if (firstCard.pairId === secondCard.pairId) {
        sound.playCorrect();
        const nextMatched = [...matchedPairIds, firstCard.pairId];
        setMatchedPairIds(nextMatched);
        setScore((s) => s + 40);
        setFlippedIds([]);

        if (nextMatched.length === 4) {
          setTimeout(() => {
            setIsGameOver(true);
            sound.playVictory();
            confetti({
              particleCount: 100,
              spread: 80,
              origin: { y: 0.6 },
            });
            onFinishGame(score + 40, "memory");
          }, 500);
        }
      } else {
        sound.playWrong();
        setTimeout(() => {
          setFlippedIds([]);
        }, 1000);
      }
    }
  };

  const handleRestart = () => {
    sound.playClick();
    const shuffled = [...MEMORY_FACT_CARDS].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlippedIds([]);
    setMatchedPairIds([]);
    setMoves(0);
    setScore(0);
    setIsGameOver(false);
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case "Moon":
        return <Moon className="w-6 h-6 text-amber-500" />;
      case "TrendingUp":
        return <TrendingUp className="w-6 h-6 text-emerald-500" />;
      case "ShieldAlert":
        return <ShieldAlert className="w-6 h-6 text-rose-500" />;
      case "UserCheck":
        return <UserCheck className="w-6 h-6 text-blue-500" />;
      case "PhoneCall":
        return <PhoneCall className="w-6 h-6 text-purple-500" />;
      case "LifeBuoy":
        return <LifeBuoy className="w-6 h-6 text-cyan-500" />;
      case "ThumbsUp":
        return <ThumbsUp className="w-6 h-6 text-orange-500" />;
      case "HeartHandshake":
        return <HeartHandshake className="w-6 h-6 text-pink-500" />;
      default:
        return <Sparkles className="w-6 h-6 text-orange-500" />;
    }
  };

  if (isGameOver) {
    return (
      <div className="max-w-md mx-auto p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-200">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-violet-500 to-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-500/30">
          <Award className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-purple-600 px-3 py-1 bg-purple-100 rounded-full">
            Trí Nhớ Siêu Phàm!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            Lật Thẻ Bí Mật Hoàn Tất
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Em đã tìm ra toàn bộ các mảnh ghép kiến thức tự bảo vệ tuổi dậy thì!
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-around">
          <div>
            <p className="text-xs font-bold text-purple-800">Số lượt lật</p>
            <p className="text-3xl font-black text-purple-600">{moves} lượt</p>
          </div>
          <div className="w-px h-10 bg-purple-200" />
          <div>
            <p className="text-xs font-bold text-purple-800">EXP Tích Lũy</p>
            <p className="text-3xl font-black text-orange-600">+{score} EXP</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleRestart}
            className="flex-1 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Chơi Lại</span>
          </button>
          <button
            onClick={onBackToHub}
            className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-95 text-white font-extrabold text-sm transition-all shadow-md shadow-orange-500/25 flex items-center justify-center gap-2"
          >
            <span>Trở Về Game Hub</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-xl bg-violet-100 text-violet-700 font-extrabold text-xs">
            Cặp đã mở: {matchedPairIds.length} / 4
          </span>
          <span className="text-xs font-bold text-slate-500">Số lượt lật: {moves}</span>
        </div>
        <div className="px-3 py-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 font-black text-xs sm:text-sm">
          {score} Điểm
        </div>
      </div>

      {/* Grid of 8 Cards (4 pairs) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {cards.map((card) => {
          const isFlipped = flippedIds.includes(card.id) || matchedPairIds.includes(card.pairId);
          const isMatched = matchedPairIds.includes(card.pairId);

          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(card)}
              disabled={isFlipped}
              className={`h-40 sm:h-44 rounded-3xl border-2 transition-all duration-300 p-3 sm:p-4 flex flex-col items-center justify-center text-center select-none shadow-xs ${
                isMatched
                  ? "bg-emerald-50 border-emerald-400 opacity-90 scale-95"
                  : isFlipped
                  ? "bg-white border-orange-500 ring-2 ring-orange-300 scale-100"
                  : "bg-gradient-to-tr from-slate-800 to-slate-900 border-slate-700 text-white hover:border-orange-400 hover:scale-105"
              }`}
            >
              {isFlipped ? (
                <div className="space-y-2 animate-in zoom-in-75 duration-200">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-slate-100 flex items-center justify-center">
                    {renderIcon(card.icon)}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-xs leading-snug">
                      {card.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">{card.detail}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="w-10 h-10 mx-auto rounded-2xl bg-orange-500 text-white flex items-center justify-center font-black text-lg shadow-md shadow-orange-500/30">
                    ?
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                    Lật Thẻ
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
