import React, { useState, useEffect } from "react";
import { QuizQuestion, StudentProfile } from "../../types";
import { QUIZ_QUESTIONS } from "../../data/gamesData";
import { sound } from "../../utils/audio";
import {
  Timer,
  Award,
  Sparkles,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Zap,
} from "lucide-react";
import confetti from "canvas-confetti";

interface SpeedQuizGameProps {
  profile: StudentProfile;
  onFinishGame: (pointsEarned: number, gameId: string) => void;
  onBackToHub: () => void;
}

export const SpeedQuizGame: React.FC<SpeedQuizGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub,
}) => {
  // Filter questions for the student's grade or show all if grade has few
  const gradeQuestions = QUIZ_QUESTIONS.filter((q) => q.grade === profile.grade);
  const activeQuestions = gradeQuestions.length >= 3 ? gradeQuestions : QUIZ_QUESTIONS;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(18);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentQ = activeQuestions[currentIndex];

  // Countdown timer for each question
  useEffect(() => {
    if (isAnswered || isGameOver) return;

    if (timeLeft <= 0) {
      handleTimeOut();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAnswered, isGameOver]);

  const handleTimeOut = () => {
    sound.playWrong();
    setIsAnswered(true);
    setSelectedAnswer(-1); // Timed out
    setStreak(0);
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    sound.playClick();
    setSelectedAnswer(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      sound.playCorrect();
      const bonusStreak = streak * 5;
      const timeBonus = Math.floor(timeLeft * 1.5);
      const earned = 20 + bonusStreak + timeBonus;
      setScore((prev) => prev + earned);
      setStreak((prev) => prev + 1);
    } else {
      sound.playWrong();
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    sound.playClick();
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setTimeLeft(18);
    } else {
      setIsGameOver(true);
      sound.playVictory();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
      onFinishGame(score, "quiz");
    }
  };

  const handleRestart = () => {
    sound.playClick();
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setStreak(0);
    setTimeLeft(18);
    setIsGameOver(false);
  };

  if (isGameOver) {
    return (
      <div className="max-w-md mx-auto p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-200">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-orange-500 to-amber-400 text-white flex items-center justify-center shadow-lg shadow-orange-500/30">
          <Award className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 px-3 py-1 bg-orange-100 rounded-full">
            Hoàn Thành Xuất Sắc!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            Quiz Nhanh Tri Thức
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Em đã trang bị thêm kiến thức tự tin bảo vệ bản thân và tôn trọng mọi người!
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-around">
          <div>
            <p className="text-xs font-bold text-amber-800">Điểm Số Đạt Được</p>
            <p className="text-3xl font-black text-amber-600">{score}</p>
          </div>
          <div className="w-px h-10 bg-amber-200" />
          <div>
            <p className="text-xs font-bold text-amber-800">EXP Tích Lũy</p>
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
      {/* Top Header Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-xl bg-orange-100 text-orange-700 font-extrabold text-xs">
            Câu {currentIndex + 1} / {activeQuestions.length}
          </span>
          <span className="text-xs font-bold text-slate-500 hidden sm:inline">
            Chủ đề: {currentQ.category}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {streak > 1 && (
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-100 text-amber-800 text-xs font-black animate-bounce">
              <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>Combo x{streak}</span>
            </div>
          )}

          <div
            className={`flex items-center gap-1 px-3 py-1 rounded-xl font-black text-xs sm:text-sm ${
              timeLeft <= 5 ? "bg-red-100 text-red-600 animate-pulse" : "bg-slate-100 text-slate-700"
            }`}
          >
            <Timer className="w-4 h-4" />
            <span>{timeLeft}s</span>
          </div>

          <div className="px-3 py-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 font-black text-xs sm:text-sm">
            {score} Điểm
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md space-y-6">
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md">
            Khối {currentQ.grade} • Thử Thách Tốc Độ
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
            {currentQ.question}
          </h2>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {currentQ.options.map((option, idx) => {
            const isCorrect = idx === currentQ.correctIndex;
            const isChosen = selectedAnswer === idx;

            let btnStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100";
            if (isAnswered) {
              if (isCorrect) {
                btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-900 shadow-xs";
              } else if (isChosen) {
                btnStyle = "bg-red-50 border-red-500 text-red-900";
              } else {
                btnStyle = "opacity-50 bg-slate-50 border-slate-200 text-slate-500";
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full p-4 rounded-2xl border-2 text-left font-semibold text-xs sm:text-sm transition-all flex items-start justify-between gap-3 ${btnStyle}`}
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-white/80 border border-slate-300 text-slate-700 font-black text-xs flex items-center justify-center shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="leading-snug">{option}</span>
                </div>

                {isAnswered && (
                  <div>
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : isChosen ? (
                      <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                    ) : null}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Explanation Card */}
        {isAnswered && (
          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs sm:text-sm text-blue-900 space-y-2 animate-in fade-in duration-200">
            <div className="flex items-center gap-1.5 font-extrabold text-blue-950">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Giải Thích Khoa Học:</span>
            </div>
            <p className="leading-relaxed">{currentQ.explanation}</p>
            {currentQ.tip && (
              <p className="font-semibold text-blue-800 text-xs">💡 Lời khuyên: {currentQ.tip}</p>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={handleNextQuestion}
                className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs sm:text-sm transition-all shadow-sm flex items-center gap-2"
              >
                <span>Câu Tiếp Theo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
