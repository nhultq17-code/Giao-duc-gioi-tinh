import React, { useState } from "react";
import { StudentProfile, AnonymousQuestion } from "../types";
import { INITIAL_ANONYMOUS_QUESTIONS } from "../data/teacherData";
import { sound } from "../utils/audio";
import {
  MessageCircleQuestion,
  Send,
  Heart,
  ShieldCheck,
  Bot,
  UserCheck,
  Smile,
} from "lucide-react";

interface SecretMailboxProps {
  profile: StudentProfile;
}

export const SecretMailbox: React.FC<SecretMailboxProps> = ({ profile }) => {
  const [questions, setQuestions] = useState<AnonymousQuestion[]>(INITIAL_ANONYMOUS_QUESTIONS);
  const [newQuestion, setNewQuestion] = useState("");
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<"feed" | "ask">("feed");

  // AI Counselor state
  const [aiChatInput, setAiChatInput] = useState("");
  const [aiMessages, setAiMessages] = useState<
    { sender: "user" | "ai"; text: string; time: string }[]
  >([
    {
      sender: "ai",
      text: `Chào ${profile.name}! Thầy/Cô Trợ lý GROW luôn sẵn sàng lắng nghe mọi băn khoăn về cơ thể, cảm xúc hay ranh giới cá nhân của em. Không có câu hỏi nào là ngớ ngẩn hay đáng xấu hổ ở đây nhé!`,
      time: "Vừa xong",
    },
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleLike = (id: string) => {
    sound.playClick();
    if (likedIds.includes(id)) {
      setLikedIds((prev) => prev.filter((i) => i !== id));
      setQuestions((prev) =>
        prev.map((q) => (q.id === id ? { ...q, likes: q.likes - 1 } : q))
      );
    } else {
      setLikedIds((prev) => [...prev, id]);
      setQuestions((prev) =>
        prev.map((q) => (q.id === id ? { ...q, likes: q.likes + 1 } : q))
      );
    }
  };

  const handleSubmitAnonymousQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;

    sound.playCorrect();
    setIsSubmitting(true);

    const questionItem: AnonymousQuestion = {
      id: "q_" + Date.now(),
      grade: profile.grade,
      gender: profile.gender === "nam" ? "Nam" : profile.gender === "nu" ? "Nữ" : "Học sinh",
      question: newQuestion.trim(),
      reply:
        "Cảm ơn câu hỏi rất chân thành của con! Ban cố vấn tâm lý FPT GROW đã tiếp nhận và sẽ có lời khuyên chi tiết gửi đến con sớm nhất nhé.",
      timestamp: "Vừa xong",
      likes: 1,
      topicTag: "Thắc mắc chung",
    };

    setTimeout(() => {
      setQuestions((prev) => [questionItem, ...prev]);
      setNewQuestion("");
      setIsSubmitting(false);
      setActiveTab("feed");
    }, 600);
  };

  const handleSendAiChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiChatInput.trim() || isAiLoading) return;

    const userText = aiChatInput.trim();
    sound.playClick();
    setAiMessages((prev) => [
      ...prev,
      { sender: "user", text: userText, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
    ]);
    setAiChatInput("");
    setIsAiLoading(true);

    try {
      const res = await fetch("/api/counselor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: userText,
          grade: profile.grade,
          gender: profile.gender,
        }),
      });

      const data = await res.json();
      const reply = data.reply || "Cảm ơn em đã chia sẻ! Em hãy luôn tự tin và yêu quý cơ thể mình nhé.";

      setAiMessages((prev) => [
        ...prev,
        { sender: "ai", text: reply, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
      ]);
      sound.playCorrect();
    } catch {
      setAiMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Thầy cô luôn ở đây để đồng hành cùng em! Mọi sự thay đổi ở tuổi dậy thì đều hoàn toàn tự nhiên.",
          time: "Vừa xong",
        },
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Top Banner with Vibrant Palette */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-slate-100 shadow-sm space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-orange-50 text-[#F27123] border border-orange-100 text-xs font-black uppercase tracking-wider">
            Không Gian Tâm Sự 100% Ẩn Danh
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#00529C] text-xs font-bold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Bảo mật & Không phán xét</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Hòm Thư Tâm Sự: Cùng <span className="text-[#00529C]">GROW</span> Lắng Nghe
        </h1>

        <p className="text-sm text-slate-600 font-normal max-w-2xl leading-relaxed">
          Nơi giải đáp mọi thắc mắc thầm kín về cơ thể, cảm xúc rung động, ranh giới và an toàn thân
          thể từ các Chuyên gia Tâm lý học đường FPT Education.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
        <button
          onClick={() => {
            sound.playClick();
            setActiveTab("feed");
          }}
          className={`py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 ${
            activeTab === "feed"
              ? "bg-white text-[#F27123] shadow-sm font-black"
              : "text-slate-600 hover:text-slate-900 font-medium"
          }`}
        >
          <MessageCircleQuestion className="w-4 h-4" />
          <span>Góc Hỏi & Đáp Tuổi Mới Lớn ({questions.length})</span>
        </button>

        <button
          onClick={() => {
            sound.playClick();
            setActiveTab("ask");
          }}
          className={`py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 ${
            activeTab === "ask"
              ? "bg-white text-[#00529C] shadow-sm font-black"
              : "text-slate-600 hover:text-slate-900 font-medium"
          }`}
        >
          <Bot className="w-4 h-4" />
          <span>Trò Chuyện Cùng Trợ Lý GROW (AI 24/7)</span>
        </button>
      </div>

      {/* 1. FEED OF QUESTIONS */}
      {activeTab === "feed" && (
        <div className="space-y-5">
          {/* Submit Question Box */}
          <div className="p-6 rounded-3xl bg-white border-2 border-slate-100 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Smile className="w-5 h-5 text-[#F27123]" />
              <span>Gửi câu hỏi ẩn danh đến Thầy/Cô chuyên gia</span>
            </h3>

            <form onSubmit={handleSubmitAnonymousQuestion} className="space-y-3">
              <textarea
                rows={3}
                required
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Em có điều gì băn khoăn về cơ thể, tình bạn, hay những thay đổi tuổi dậy thì? Hãy viết tại đây, danh tính của em hoàn toàn được giữ bí mật..."
                className="w-full p-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F27123] text-sm text-slate-800"
              />

              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">
                  🔒 Tin nhắn gửi ẩn danh • Lớp {profile.className}
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-2xl bg-[#F27123] hover:bg-[#e06217] text-white font-bold text-sm shadow-sm transition-all flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Đang gửi..." : "Gửi Ẩn Danh"}</span>
                </button>
              </div>
            </form>
          </div>

          {/* List of Q&A */}
          <div className="space-y-4">
            {questions.map((q) => {
              const isLiked = likedIds.includes(q.id);

              return (
                <div
                  key={q.id}
                  className="p-6 rounded-3xl bg-white border-2 border-slate-100 shadow-sm space-y-4 hover:border-orange-200 transition-all"
                >
                  {/* Student Question */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-orange-50 text-[#F27123] text-xs font-bold">
                          Khối {q.grade} • {q.gender}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-[#00529C] text-xs font-bold">
                          {q.topicTag}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400">{q.timestamp}</span>
                    </div>

                    <p className="font-bold text-slate-900 text-base leading-snug">
                      "{q.question}"
                    </p>
                  </div>

                  {/* Counselor Reply */}
                  {q.reply && (
                    <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-sm text-slate-800 space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-[#00529C]">
                        <UserCheck className="w-4 h-4 text-[#00529C]" />
                        <span>Lời Khuyên Từ Chuyên Gia Tâm Lý GROW:</span>
                      </div>
                      <p className="leading-relaxed text-slate-700">{q.reply}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <button
                      onClick={() => handleLike(q.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-colors ${
                        isLiked
                          ? "bg-rose-50 text-rose-600"
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${isLiked ? "fill-rose-500 text-rose-500" : ""}`}
                      />
                      <span>{q.likes} Hữu ích</span>
                    </button>

                    <span className="text-slate-400 font-medium text-[11px]">
                      Kiểm duyệt bởi Ban Giám hiệu FPT
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. AI LIVE COUNSELOR CHAT */}
      {activeTab === "ask" && (
        <div className="p-6 rounded-3xl bg-white border-2 border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#00529C] text-white flex items-center justify-center shadow-sm">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  Trợ Lý Tâm Lý GROW (FPT AI)
                </h3>
                <p className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Sẵn sàng hỗ trợ 24/7</span>
                </p>
              </div>
            </div>

            <span className="text-xs text-slate-400 hidden sm:inline font-medium">
              Phù hợp học sinh THCS
            </span>
          </div>

          {/* Chat message box */}
          <div className="h-[340px] sm:h-[400px] overflow-y-auto space-y-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            {aiMessages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.sender === "ai" && (
                  <div className="w-7 h-7 rounded-xl bg-[#F27123] text-white flex items-center justify-center text-xs shrink-0 mt-1 font-bold">
                    G
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#00529C] text-white rounded-tr-none font-medium shadow-xs"
                      : "bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-2xs"
                  }`}
                >
                  <p>{msg.text}</p>
                  <span
                    className={`block text-[10px] mt-1 text-right ${
                      msg.sender === "user" ? "text-sky-200" : "text-slate-400"
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {isAiLoading && (
              <div className="flex gap-2 items-center text-slate-400 text-xs p-2">
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce delay-100" />
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce delay-200" />
                <span>Trợ lý GROW đang suy nghĩ lời khuyên khoa học...</span>
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="flex flex-wrap gap-1.5">
            {[
              "Làm sao để biết mình bắt đầu dậy thì?",
              "Quy tắc 5 ngón tay là gì ạ?",
              "Con bị nổi mụn nhiều có cách nào khắc phục?",
              "Bạn bè thách thức làm việc xấu thì từ chối sao?",
            ].map((promptText, i) => (
              <button
                key={i}
                onClick={() => setAiChatInput(promptText)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-orange-50 hover:text-[#F27123] text-slate-600 text-xs font-semibold transition-all border border-slate-200"
              >
                {promptText}
              </button>
            ))}
          </div>

          {/* Chat input */}
          <form onSubmit={handleSendAiChat} className="flex gap-2">
            <input
              type="text"
              required
              value={aiChatInput}
              onChange={(e) => setAiChatInput(e.target.value)}
              placeholder="Nhập câu hỏi của em cho Trợ lý GROW..."
              className="flex-1 px-4 py-3 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#F27123] text-sm text-slate-800"
            />
            <button
              type="submit"
              disabled={isAiLoading || !aiChatInput.trim()}
              className="px-5 py-3 rounded-2xl bg-[#F27123] hover:bg-[#e06217] text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Gửi</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
