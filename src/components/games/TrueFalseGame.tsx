import React, { useState } from "react";
import { TrueFalseCard, StudentProfile } from "../../types";
import { TRUE_FALSE_CARDS } from "../../data/gamesData";
import { sound } from "../../utils/audio";
import { Check, X, Award, RotateCcw, Sparkles, HelpCircle, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";

interface TrueFalseGameProps {
  profile: StudentProfile;
  onFinishGame: (pointsEarned: number, gameId: string) => void;
  onBackToHub: () => void;
}

export const TrueFalseGame: React.FC<TrueFalseGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub,
}) => {
  const gradeCards = TRUE_FALSE_CARDS.filter((c) => c.grade === profile.grade);
  const activeCards = gradeCards.length >= 3 ? gradeCards : TRUE_FALSE_CARDS;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentCard = activeCards[currentIndex];

  const handleChoice = (choice: boolean) => {
    if (userChoice !== null) return;
    sound.playClick();
    setUserChoice(choice);

    if (choice === currentCard.isTrue) {
      sound.playCorrect();
      setScore((prev) => prev + 25);
    } else {
      sound.playWrong();
    }
  };

  const handleNext = () => {
    sound.playClick();
    if (currentIndex + 1 < activeCards.length) {
      setCurrentIndex((prev) => prev + 1);
      setUserChoice(null);
    } else {
      setIsGameOver(true);
      sound.playVictory();
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
      });
      onFinishGame(score, "true_false");
    }
  };

  const handleRestart = () => {
    sound.playClick();
    setCurrentIndex(0);
    setUserChoice(null);
    setScore(0);
    setIsGameOver(false);
  };

  if (isGameOver) {
    return (
      <div className="max-w-md mx-auto p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-200">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-cyan-500 to-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
          <Award className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 px-3 py-1 bg-blue-100 rounded-full">
            Đã Lật Tẩy Tất Cả Hiểu Lầm!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            Đúng Hay Sai: Thật Hay Đồn?
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Hiểu đúng bản chất sinh học và ranh giới giúp em luôn an toàn và tự tin.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-around">
          <div>
            <p className="text-xs font-bold text-blue-800">Điểm Đạt Được</p>
            <p className="text-3xl font-black text-blue-600">{score}</p>
          </div>
          <div className="w-px h-10 bg-blue-200" />
          <div>
            <p className="text-xs font-bold text-blue-800">EXP Tích Lũy</p>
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
    <div className="max-w-xl mx-auto space-y-5 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-xl bg-blue-100 text-blue-700 font-extrabold text-xs">
            Thẻ {currentIndex + 1} / {activeCards.length}
          </span>
          <span className="text-xs font-bold text-slate-500">Chủ đề: {currentCard.category}</span>
        </div>
        <div className="px-3 py-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 font-black text-xs sm:text-sm">
          {score} Điểm
        </div>
      </div>

      {/* Main Flashcard */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white to-slate-50 border border-slate-200 shadow-md space-y-6 text-center">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
          <HelpCircle className="w-6 h-6" />
        </div>

        <div className="space-y-3">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            Khẳng định này ĐÚNG hay SAI?
          </span>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 leading-snug px-2">
            "{currentCard.statement}"
          </h2>
        </div>

        {/* Big Action Buttons */}
        {userChoice === null ? (
          <div className="grid grid-cols-2 gap-4 pt-2">
            <button
              onClick={() => handleChoice(true)}
              className="p-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-base sm:text-lg transition-all shadow-md shadow-emerald-500/25 flex flex-col items-center justify-center gap-1.5 active:scale-95"
            >
              <Check className="w-7 h-7" />
              <span>ĐÚNG (Sự Thật)</span>
            </button>

            <button
              onClick={() => handleChoice(false)}
              className="p-5 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-black text-base sm:text-lg transition-all shadow-md shadow-rose-500/25 flex flex-col items-center justify-center gap-1.5 active:scale-95"
            >
              <X className="w-7 h-7" />
              <span>SAI (Hiểu Lầm)</span>
            </button>
          </div>
        ) : (
          /* Result feedback */
          <div
            className={`p-5 rounded-2xl border-2 text-left space-y-3 animate-in zoom-in-95 duration-150 ${
              userChoice === currentCard.isTrue
                ? "bg-emerald-50 border-emerald-500 text-emerald-950"
                : "bg-rose-50 border-rose-500 text-rose-950"
            }`}
          >
            <div className="flex items-center gap-2 font-black text-sm sm:text-base">
              {userChoice === currentCard.isTrue ? (
                <>
                  <Check className="w-5 h-5 text-emerald-600" />
                  <span className="text-emerald-700">Chính xác! (+25 Điểm)</span>
                </>
              ) : (
                <>
                  <X className="w-5 h-5 text-rose-600" />
                  <span className="text-rose-700">Chưa chính xác rồi!</span>
                </>
              )}
            </div>

            <p className="text-xs sm:text-sm font-medium leading-relaxed">
              🔬 <strong>Sự thật khoa học:</strong> {currentCard.explanation}
            </p>

            <div className="pt-2 flex justify-end">
              <button
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm transition-all shadow-sm flex items-center gap-2"
              >
                <span>Thẻ Tiếp Theo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
