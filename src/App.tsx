import React, { useState, useEffect } from "react";
import { StudentProfile, NavigationTab, TopicItem } from "./types";
import { TOPICS_DATA } from "./data/curriculumData";
import { Navbar } from "./components/Navbar";
import { ProfileModal } from "./components/ProfileModal";
import { StudentHome } from "./components/StudentHome";
import { GradeTopicDetail } from "./components/GradeTopicDetail";
import { GameHub } from "./components/GameHub";
import { LeaderboardBadges } from "./components/LeaderboardBadges";
import { SecretMailbox } from "./components/SecretMailbox";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { StudentOnboarding } from "./components/StudentOnboarding";

// Games
import { SpeedQuizGame } from "./components/games/SpeedQuizGame";
import { TrueFalseGame } from "./components/games/TrueFalseGame";
import { MatchPairGame } from "./components/games/MatchPairGame";
import { ScenarioGame } from "./components/games/ScenarioGame";
import { ObstacleRunnerGame } from "./components/games/ObstacleRunnerGame";
import { MemoryCardGame } from "./components/games/MemoryCardGame";

import { sound } from "./utils/audio";

const STORAGE_KEY = "grow_fpt_student_profile_v2";

export default function App() {
  const [profile, setProfile] = useState<StudentProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.name && parsed.name.trim().length > 0) {
          return parsed;
        }
      }
      return null;
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState<NavigationTab>("home");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSoundMuted, setIsSoundMuted] = useState(false);

  // Selected topic for lesson reader
  const [activeTopic, setActiveTopic] = useState<TopicItem | null>(null);

  // Selected game for arcade play
  const [activeGameId, setActiveGameId] = useState<string | null>(null);

  // Persist profile changes to localStorage
  useEffect(() => {
    if (profile) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      } catch (e) {
        console.warn("Local storage write error:", e);
      }
    }
  }, [profile]);

  const handleCompleteOnboarding = (newProfile: StudentProfile) => {
    setProfile(newProfile);
    setActiveTab("home");
    setActiveTopic(null);
    setActiveGameId(null);
  };

  const handleUpdateProfile = (updated: StudentProfile) => {
    setProfile(updated);
  };

  const handleSwitchStudent = () => {
    sound.playClick();
    setProfile(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn("Remove storage error:", e);
    }
  };

  const handleToggleSound = () => {
    const nextState = !isSoundMuted;
    setIsSoundMuted(nextState);
    sound.setMuted(nextState);
    if (!nextState) sound.playClick();
  };

  const handleTabChange = (tab: NavigationTab) => {
    sound.playClick();
    setActiveTab(tab);
    setActiveTopic(null);
    setActiveGameId(null);
  };

  // Complete a topic lesson
  const handleCompleteTopic = (topicId: string, expEarned: number) => {
    if (!profile) return;
    setProfile((prev) => {
      if (!prev) return prev;
      const alreadyDone = prev.completedTopics.includes(topicId);
      const nextCompleted = alreadyDone
        ? prev.completedTopics
        : [...prev.completedTopics, topicId];
      const nextExp = alreadyDone ? prev.exp : prev.exp + expEarned;

      return {
        ...prev,
        completedTopics: nextCompleted,
        exp: nextExp,
      };
    });
  };

  // Finish a mini-game
  const handleFinishGame = (pointsEarned: number, gameId: string) => {
    if (!profile) return;
    setProfile((prev) => {
      if (!prev) return prev;
      const currentHigh = prev.gameHighScores[gameId] || 0;
      const nextScores = {
        ...prev.gameHighScores,
        [gameId]: Math.max(currentHigh, pointsEarned),
      };

      return {
        ...prev,
        exp: prev.exp + pointsEarned,
        gameHighScores: nextScores,
      };
    });
  };

  // If student hasn't entered their real name and class, show Onboarding Check-In Gate!
  if (!profile) {
    return <StudentOnboarding onComplete={handleCompleteOnboarding} />;
  }

  const renderActiveGame = () => {
    switch (activeGameId) {
      case "quiz":
        return (
          <SpeedQuizGame
            profile={profile}
            onFinishGame={handleFinishGame}
            onBackToHub={() => setActiveGameId(null)}
          />
        );
      case "true_false":
        return (
          <TrueFalseGame
            profile={profile}
            onFinishGame={handleFinishGame}
            onBackToHub={() => setActiveGameId(null)}
          />
        );
      case "match":
        return (
          <MatchPairGame
            profile={profile}
            onFinishGame={handleFinishGame}
            onBackToHub={() => setActiveGameId(null)}
          />
        );
      case "scenario":
        return (
          <ScenarioGame
            profile={profile}
            onFinishGame={handleFinishGame}
            onBackToHub={() => setActiveGameId(null)}
          />
        );
      case "runner":
        return (
          <ObstacleRunnerGame
            profile={profile}
            onFinishGame={handleFinishGame}
            onBackToHub={() => setActiveGameId(null)}
          />
        );
      case "memory":
        return (
          <MemoryCardGame
            profile={profile}
            onFinishGame={handleFinishGame}
            onBackToHub={() => setActiveGameId(null)}
          />
        );
      default:
        return (
          <GameHub
            profile={profile}
            onSelectGame={(gameId) => setActiveGameId(gameId)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        profile={profile}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onOpenProfile={() => setIsProfileOpen(true)}
        onSwitchStudent={handleSwitchStudent}
        isSoundMuted={isSoundMuted}
        onToggleSound={handleToggleSound}
      />

      {/* Main Container Viewport */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* If user is reading a specific topic */}
        {activeTopic ? (
          <GradeTopicDetail
            topic={activeTopic}
            profile={profile}
            onBack={() => setActiveTopic(null)}
            onCompleteTopic={handleCompleteTopic}
            onPlayRelatedGame={(gameId) => {
              setActiveTopic(null);
              setActiveTab("games");
              setActiveGameId(gameId);
            }}
          />
        ) : (
          <>
            {/* 1. HOME TAB */}
            {activeTab === "home" && (
              <StudentHome
                profile={profile}
                onSelectTopic={(topic) => setActiveTopic(topic)}
                onOpenGames={() => {
                  setActiveTab("games");
                  setActiveGameId(null);
                }}
                onLaunchGame={(gameId) => {
                  setActiveTab("games");
                  setActiveGameId(gameId);
                }}
                onOpenMailbox={() => setActiveTab("mailbox")}
              />
            )}

            {/* 2. TOPICS / CURRICULUM TAB */}
            {activeTab === "topics" && (
              <div className="space-y-6">
                <div className="p-6 sm:p-8 rounded-3xl bg-[#00529C] text-white shadow-md space-y-2">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider text-white">
                    Thư Viện Tri Thức Tuổi Dậy Thì
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-black">
                    Khám Phá Toàn Bộ Chủ Đề (Lớp 6 – Lớp 9)
                  </h1>
                  <p className="text-xs sm:text-sm text-sky-100 font-medium max-w-2xl">
                    Mỗi chủ đề đều có hình ảnh minh họa, giọng đọc tóm tắt khoa học và bài tập vận dụng sinh động.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {TOPICS_DATA.map((topic) => {
                    const isDone = profile.completedTopics.includes(topic.id);

                    return (
                      <div
                        key={topic.id}
                        className="bg-white rounded-3xl border-2 border-slate-100 shadow-sm hover:border-orange-300 transition-all duration-300 p-6 flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="px-2.5 py-1 rounded-lg bg-orange-100 text-[#F27123] text-[11px] font-black uppercase">
                              Khối {topic.grade} • {topic.readTime}
                            </span>
                            {isDone && (
                              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                                Đã học ✓
                              </span>
                            )}
                          </div>

                          <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                            {topic.title}
                          </h3>

                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                            {topic.shortDesc}
                          </p>
                        </div>

                        <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-xs font-bold text-[#F27123]">
                            +{topic.expReward} EXP
                          </span>

                          <button
                            onClick={() => {
                              sound.playClick();
                              setActiveTopic(topic);
                            }}
                            className="px-4 py-2 rounded-xl bg-[#F27123] hover:bg-[#e06217] text-white font-extrabold text-xs transition-all shadow-sm"
                          >
                            {isDone ? "Xem Lại Bài" : "Bắt Đầu Học"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. GAMES HUB & MINI GAMES */}
            {activeTab === "games" && renderActiveGame()}

            {/* 4. LEADERBOARD & BADGES */}
            {activeTab === "leaderboard" && <LeaderboardBadges profile={profile} />}

            {/* 5. SECRET MAILBOX & AI COUNSELOR */}
            {activeTab === "mailbox" && <SecretMailbox profile={profile} />}

            {/* 6. TEACHER DASHBOARD */}
            {activeTab === "teacher" && <TeacherDashboard />}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-black text-slate-800">GROW © 2026</span>
            <span>• Nền tảng Giáo dục Giới tính Tương tác THCS FPT</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
            <span>Phương châm: "Trải nghiệm để Trưởng thành"</span>
            <span>Tổng đài bảo vệ trẻ em: <strong>111</strong> (24/7)</span>
          </div>
        </div>
      </footer>

      {/* Profile / Grade Switcher Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        profile={profile}
        onClose={() => setIsProfileOpen(false)}
        onSave={handleUpdateProfile}
      />
    </div>
  );
}
