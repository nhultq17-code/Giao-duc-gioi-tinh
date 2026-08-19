import React, { useState, useEffect } from "react";
import { MatchPair, StudentProfile } from "../../types";
import { MATCH_PAIRS } from "../../data/gamesData";
import { sound } from "../../utils/audio";
import { Check, Award, RotateCcw, Link2, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

interface MatchPairGameProps {
  profile: StudentProfile;
  onFinishGame: (pointsEarned: number, gameId: string) => void;
  onBackToHub: () => void;
}

export const MatchPairGame: React.FC<MatchPairGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub,
}) => {
  const [pairs] = useState<MatchPair[]>(MATCH_PAIRS);
  const [shuffledLeft, setShuffledLeft] = useState<{ id: string; text: string }[]>([]);
  const [shuffledRight, setShuffledRight] = useState<{ id: string; text: string }[]>([]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);

  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    // Shuffle left items and right items separately
    const lefts = pairs.map((p) => ({ id: p.id, text: p.left })).sort(() => Math.random() - 0.5);
    const rights = pairs.map((p) => ({ id: p.id, text: p.right })).sort(() => Math.random() - 0.5);
    setShuffledLeft(lefts);
    setShuffledRight(rights);
  }, [pairs]);

  const handleSelectLeft = (id: string) => {
    if (matchedIds.includes(id)) return;
    sound.playClick();
    setSelectedLeft(id);
    if (selectedRight) {
      checkMatch(id, selectedRight);
    }
  };

  const handleSelectRight = (id: string) => {
    if (matchedIds.includes(id)) return;
    sound.playClick();
    setSelectedRight(id);
    if (selectedLeft) {
      checkMatch(selectedLeft, id);
    }
  };

  const checkMatch = (leftId: string, rightId: string) => {
    if (leftId === rightId) {
      sound.playCorrect();
      setMatchedIds((prev) => {
        const updated = [...prev, leftId];
        if (updated.length === pairs.length) {
          setTimeout(() => {
            setIsGameOver(true);
            sound.playVictory();
            confetti({
              particleCount: 100,
              spread: 80,
              origin: { y: 0.6 },
            });
            onFinishGame(score + 30, "match");
          }, 400);
        }
        return updated;
      });
      setScore((prev) => prev + 30);
      setSelectedLeft(null);
      setSelectedRight(null);
    } else {
      sound.playWrong();
      setWrongPair({ left: leftId, right: rightId });
      setTimeout(() => {
        setWrongPair(null);
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 700);
    }
  };

  const handleRestart = () => {
    sound.playClick();
    setMatchedIds([]);
    setSelectedLeft(null);
    setSelectedRight(null);
    setScore(0);
    setIsGameOver(false);
    const lefts = pairs.map((p) => ({ id: p.id, text: p.left })).sort(() => Math.random() - 0.5);
    const rights = pairs.map((p) => ({ id: p.id, text: p.right })).sort(() => Math.random() - 0.5);
    setShuffledLeft(lefts);
    setShuffledRight(rights);
  };

  if (isGameOver) {
    return (
      <div className="max-w-md mx-auto p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-200">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
          <Award className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 px-3 py-1 bg-emerald-100 rounded-full">
            Ghép Đôi Hoàn Tất!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            Bậc Thầy Kết Nối Tri Thức
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Em đã nắm vững các cặp khái niệm sinh học và kỹ năng an toàn cơ bản!
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-around">
          <div>
            <p className="text-xs font-bold text-emerald-800">Điểm Đạt Được</p>
            <p className="text-3xl font-black text-emerald-600">{score}</p>
          </div>
          <div className="w-px h-10 bg-emerald-200" />
          <div>
            <p className="text-xs font-bold text-emerald-800">EXP Tích Lũy</p>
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
    <div className="max-w-4xl mx-auto space-y-5 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold text-xs">
            Đã ghép: {matchedIds.length} / {pairs.length} cặp
          </span>
          <span className="text-xs font-bold text-slate-500 hidden sm:inline">
            Chọn 1 thẻ bên trái rồi chọn 1 thẻ tương ứng bên phải
          </span>
        </div>
        <div className="px-3 py-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 font-black text-xs sm:text-sm">
          {score} Điểm
        </div>
      </div>

      {/* Two columns grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Column */}
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 px-1">
            Khái niệm / Tình huống (Cột A)
          </h3>
          {shuffledLeft.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedLeft === item.id;
            const isWrong = wrongPair?.left === item.id;

            let cardStyle = "bg-white border-slate-200 text-slate-800 hover:border-orange-300";
            if (isMatched) {
              cardStyle = "bg-emerald-50 border-emerald-400 text-emerald-900 opacity-60";
            } else if (isWrong) {
              cardStyle = "bg-red-50 border-red-500 text-red-900 animate-shake";
            } else if (isSelected) {
              cardStyle = "bg-orange-50 border-orange-500 text-orange-900 ring-2 ring-orange-400";
            }

            return (
              <button
                key={item.id}
                disabled={isMatched}
                onClick={() => handleSelectLeft(item.id)}
                className={`w-full p-4 rounded-2xl border-2 text-left font-bold text-xs sm:text-sm transition-all flex items-center justify-between gap-3 shadow-xs ${cardStyle}`}
              >
                <span>{item.text}</span>
                {isMatched && <Check className="w-5 h-5 text-emerald-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 px-1">
            Tác dụng / Biểu hiện tương ứng (Cột B)
          </h3>
          {shuffledRight.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedRight === item.id;
            const isWrong = wrongPair?.right === item.id;

            let cardStyle = "bg-white border-slate-200 text-slate-800 hover:border-orange-300";
            if (isMatched) {
              cardStyle = "bg-emerald-50 border-emerald-400 text-emerald-900 opacity-60";
            } else if (isWrong) {
              cardStyle = "bg-red-50 border-red-500 text-red-900 animate-shake";
            } else if (isSelected) {
              cardStyle = "bg-orange-50 border-orange-500 text-orange-900 ring-2 ring-orange-400";
            }

            return (
              <button
                key={item.id}
                disabled={isMatched}
                onClick={() => handleSelectRight(item.id)}
                className={`w-full p-4 rounded-2xl border-2 text-left font-bold text-xs sm:text-sm transition-all flex items-center justify-between gap-3 shadow-xs ${cardStyle}`}
              >
                <span>{item.text}</span>
                {isMatched && <Check className="w-5 h-5 text-emerald-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
