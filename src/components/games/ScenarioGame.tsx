import React, { useState } from "react";
import { ScenarioItem, StudentProfile } from "../../types";
import { SCENARIO_ITEMS } from "../../data/gamesData";
import { sound } from "../../utils/audio";
import {
  Sparkles,
  Award,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  HeartHandshake,
  UserCheck,
} from "lucide-react";
import confetti from "canvas-confetti";

interface ScenarioGameProps {
  profile: StudentProfile;
  onFinishGame: (pointsEarned: number, gameId: string) => void;
  onBackToHub: () => void;
}

export const ScenarioGame: React.FC<ScenarioGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub,
}) => {
  const gradeScenarios = SCENARIO_ITEMS.filter((s) => s.grade === profile.grade);
  const activeScenarios = gradeScenarios.length >= 1 ? gradeScenarios : SCENARIO_ITEMS;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoiceIndex, setSelectedChoiceIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentScenario = activeScenarios[currentIndex];

  const handleSelectChoice = (idx: number) => {
    if (selectedChoiceIndex !== null) return;
    sound.playClick();
    setSelectedChoiceIndex(idx);

    const choice = currentScenario.choices[idx];
    if (choice.isSafe) {
      sound.playCorrect();
      setScore((prev) => prev + choice.points);
    } else {
      sound.playWrong();
      setScore((prev) => prev + choice.points);
    }
  };

  const handleNext = () => {
    sound.playClick();
    if (currentIndex + 1 < activeScenarios.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedChoiceIndex(null);
    } else {
      setIsGameOver(true);
      sound.playVictory();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
      onFinishGame(score, "scenario");
    }
  };

  const handleRestart = () => {
    sound.playClick();
    setCurrentIndex(0);
    setSelectedChoiceIndex(null);
    setScore(0);
    setIsGameOver(false);
  };

  if (isGameOver) {
    return (
      <div className="max-w-md mx-auto p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-200">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-purple-500 to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <Award className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 px-3 py-1 bg-indigo-100 rounded-full">
            Bản Lĩnh Trưởng Thành!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            Xử Lý Tình Huống Thực Tế
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Em đã đưa ra những quyết định sáng suốt để bảo vệ bản thân và tôn trọng người khác.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-around">
          <div>
            <p className="text-xs font-bold text-indigo-800">Điểm Số Đạt Được</p>
            <p className="text-3xl font-black text-indigo-600">{score}</p>
          </div>
          <div className="w-px h-10 bg-indigo-200" />
          <div>
            <p className="text-xs font-bold text-indigo-800">EXP Tích Lũy</p>
            <p className="text-3xl font-black text-orange-600">+{score} EXP</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleRestart}
            className="flex-1 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Thử Lại</span>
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

  const selectedChoice =
    selectedChoiceIndex !== null ? currentScenario.choices[selectedChoiceIndex] : null;

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-xl bg-purple-100 text-purple-700 font-extrabold text-xs">
            Tình huống {currentIndex + 1} / {activeScenarios.length}
          </span>
          <span className="text-xs font-bold text-slate-500">
            Nhân vật: {currentScenario.character}
          </span>
        </div>
        <div className="px-3 py-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 font-black text-xs sm:text-sm">
          {score} Điểm
        </div>
      </div>

      {/* Scenario Stage */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md space-y-6">
        <div className="space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600 bg-purple-50 px-2.5 py-1 rounded-md">
            Khối {currentScenario.grade} • Thử Thách Ứng Xử
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
            {currentScenario.title}
          </h2>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2">
            <p>
              <strong>Bối cảnh:</strong> {currentScenario.context}
            </p>
            <p className="font-semibold text-slate-900">
              ⚡ <strong>Tình thế:</strong> {currentScenario.situation}
            </p>
          </div>
        </div>

        {/* Choices */}
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-600">
            Nếu là em trong hoàn cảnh này, em sẽ lựa chọn cách nào?
          </h3>

          {currentScenario.choices.map((choice, idx) => {
            const isChosen = selectedChoiceIndex === idx;

            let cardStyle = "bg-white border-slate-200 text-slate-800 hover:border-purple-300";
            if (selectedChoiceIndex !== null) {
              if (isChosen) {
                cardStyle = choice.isSafe
                  ? "bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-400"
                  : "bg-rose-50 border-rose-500 text-rose-950 ring-2 ring-rose-400";
              } else {
                cardStyle = "opacity-50 bg-slate-50 border-slate-200 text-slate-500";
              }
            }

            return (
              <button
                key={idx}
                disabled={selectedChoiceIndex !== null}
                onClick={() => handleSelectChoice(idx)}
                className={`w-full p-4 rounded-2xl border-2 text-left font-semibold text-xs sm:text-sm transition-all flex items-start gap-3 shadow-xs ${cardStyle}`}
              >
                <span className="w-6 h-6 rounded-lg bg-purple-100 text-purple-700 font-black text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="leading-snug">{choice.text}</span>
              </button>
            );
          })}
        </div>

        {/* Outcome & Expert Takeaway */}
        {selectedChoice && (
          <div
            className={`p-5 rounded-2xl border-2 space-y-3 animate-in fade-in duration-200 ${
              selectedChoice.isSafe
                ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                : "bg-rose-50 border-rose-300 text-rose-950"
            }`}
          >
            <div className="flex items-center gap-2 font-black text-sm sm:text-base">
              {selectedChoice.isSafe ? (
                <>
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span className="text-emerald-700">Quyết định an toàn & thông thái!</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                  <span className="text-rose-700">Cần cẩn trọng hơn nhé!</span>
                </>
              )}
            </div>

            <p className="text-xs sm:text-sm leading-relaxed">{selectedChoice.feedback}</p>

            <div className="pt-2 border-t border-slate-200 text-xs text-slate-700 space-y-1">
              <p className="font-extrabold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>Lời khuyên từ Chuyên gia Tâm lý GROW:</span>
              </p>
              <p>{currentScenario.expertTakeaway}</p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs sm:text-sm transition-all shadow-sm flex items-center gap-2"
              >
                <span>Tình Huống Tiếp Theo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
