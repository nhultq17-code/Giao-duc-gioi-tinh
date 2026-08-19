import React, { useState } from "react";
import { TopicItem, StudentProfile } from "../types";
import { sound } from "../utils/audio";
import {
  ArrowLeft,
  BookOpen,
  Sparkles,
  ShieldAlert,
  CheckCircle,
  HelpCircle,
  Volume2,
  Gamepad2,
  Award,
} from "lucide-react";
import confetti from "canvas-confetti";

interface GradeTopicDetailProps {
  topic: TopicItem;
  profile: StudentProfile;
  onBack: () => void;
  onCompleteTopic: (topicId: string, exp: number) => void;
  onPlayRelatedGame: (gameId: string) => void;
}

export const GradeTopicDetail: React.FC<GradeTopicDetailProps> = ({
  topic,
  profile,
  onBack,
  onCompleteTopic,
  onPlayRelatedGame,
}) => {
  const [isReading, setIsReading] = useState(false);
  const isCompleted = profile.completedTopics.includes(topic.id);

  const handleSpeech = () => {
    if (!window.speechSynthesis) return;

    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      return;
    }

    const textToRead = `${topic.title}. ${topic.overview}. Điểm cốt lõi: ${topic.keyPoints
      .map((p) => p.title + ": " + p.description)
      .join(". ")}`;

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = "vi-VN";
    utterance.rate = 1.0;

    utterance.onend = () => setIsReading(false);
    utterance.onerror = () => setIsReading(false);

    window.speechSynthesis.speak(utterance);
    setIsReading(true);
  };

  const handleFinishReading = () => {
    sound.playVictory();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    onCompleteTopic(topic.id, topic.expReward);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      {/* Top Breadcrumb & Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            sound.playClick();
            if (window.speechSynthesis) window.speechSynthesis.cancel();
            onBack();
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-sm transition-all shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại lộ trình bài học</span>
        </button>

        <div className="flex items-center gap-2">
          {/* Read aloud button */}
          <button
            onClick={handleSpeech}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl border text-sm font-bold transition-all shadow-xs ${
              isReading
                ? "bg-amber-100 border-amber-300 text-amber-900 animate-pulse"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Volume2 className="w-4 h-4 text-[#F27123]" />
            <span>{isReading ? "Đang đọc..." : "Nghe đọc bài"}</span>
          </button>
        </div>
      </div>

      {/* Hero Banner with Vibrant Theme */}
      <div className={`p-6 sm:p-8 rounded-3xl ${topic.bannerColor} shadow-md relative overflow-hidden text-white`}>
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black text-white uppercase tracking-wider">
              Khối {topic.grade} • THCS FPT
            </span>
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Thời gian đọc: {topic.readTime}</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-300 text-amber-950 text-xs font-black flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>+{topic.expReward} EXP</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
            {topic.title}
          </h1>

          <p className="text-sm sm:text-base text-white/95 font-normal max-w-2xl leading-relaxed">
            {topic.overview}
          </p>
        </div>
      </div>

      {/* Main Core Points Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {topic.keyPoints.map((point, index) => (
          <div
            key={index}
            className="p-6 rounded-3xl bg-white border-2 border-slate-100 shadow-sm space-y-3 hover:border-orange-200 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#F27123] font-black text-xs flex items-center justify-center mb-2 border border-orange-100">
                0{index + 1}
              </div>
              <h3 className="font-bold text-slate-900 text-base leading-snug">
                {point.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                {point.description}
              </p>
            </div>
            {point.tip && (
              <div className="p-3 bg-amber-50 border border-amber-200/80 rounded-2xl text-xs text-amber-900 font-medium flex items-start gap-1.5 mt-2">
                <span className="font-bold shrink-0">💡 Mẹo nhỏ:</span>
                <span>{point.tip}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Scientific Myth vs Fact */}
      <div className="p-6 sm:p-7 rounded-3xl bg-slate-900 text-white shadow-md space-y-4">
        <div className="flex items-center gap-2 text-amber-400">
          <HelpCircle className="w-5 h-5" />
          <h3 className="font-black text-sm uppercase tracking-wider">
            Góc Khoa Học: Thật Hay Đồn?
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-red-950/60 border border-red-800/60 space-y-1.5">
            <span className="text-[11px] font-black uppercase tracking-wider text-red-400">
              ❌ Hiểu Lầm Thường Gặp
            </span>
            <p className="text-sm font-semibold text-red-100">{topic.scientificMythVsFact.myth}</p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-800/60 space-y-1.5">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400">
              ✅ Sự Thật Khoa Học
            </span>
            <p className="text-sm font-semibold text-emerald-100">
              {topic.scientificMythVsFact.fact}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed border-t border-slate-800 pt-3">
          🔬 <strong>Giải thích chuyên sâu:</strong> {topic.scientificMythVsFact.explanation}
        </p>
      </div>

      {/* Safety & Action Rule */}
      <div className="p-6 rounded-3xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1 flex items-start gap-3">
          <div className="p-2.5 rounded-2xl bg-[#00529C] text-white shrink-0 shadow-xs">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-[#00529C] text-base">
              Nguyên Tắc An Toàn: {topic.safetyRule.title}
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 font-medium">
              {topic.safetyRule.action}
            </p>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-6 rounded-3xl bg-white border-2 border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
              isCompleted ? "bg-emerald-100 text-emerald-600" : "bg-orange-100 text-[#F27123]"
            }`}
          >
            {isCompleted ? <CheckCircle className="w-6 h-6" /> : <Award className="w-6 h-6 text-[#F27123]" />}
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-base">
              {isCompleted ? "Em đã hoàn thành bài đọc này!" : "Đã đọc xong bài học?"}
            </h4>
            <p className="text-xs text-slate-500">
              {isCompleted
                ? "Thực hành ngay với mini game để nhận thêm điểm thưởng và vinh danh!"
                : "Bấm hoàn thành để cộng ngay +" + topic.expReward + " EXP vào bảng xếp hạng!"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {!isCompleted && (
            <button
              onClick={handleFinishReading}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Đã hiểu bài (+{topic.expReward} EXP)</span>
            </button>
          )}

          <button
            onClick={() => {
              sound.playClick();
              onPlayRelatedGame(topic.recommendedGameId);
            }}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-2xl bg-[#F27123] hover:bg-[#e06217] text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-orange-500/20 flex items-center justify-center gap-2"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Chơi Mini Game Ngay</span>
          </button>
        </div>
      </div>
    </div>
  );
};
