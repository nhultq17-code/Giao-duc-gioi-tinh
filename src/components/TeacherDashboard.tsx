import React, { useState } from "react";
import { TEACHER_STATS } from "../data/teacherData";
import { sound } from "../utils/audio";
import {
  Users,
  AlertTriangle,
  TrendingUp,
  BookCheck,
  Download,
  Filter,
  Sparkles,
  GraduationCap,
} from "lucide-react";

export const TeacherDashboard: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<string>("Tất cả");
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const filteredStats =
    selectedClass === "Tất cả"
      ? TEACHER_STATS
      : TEACHER_STATS.filter((s) => s.className === selectedClass);

  const totalStudents = TEACHER_STATS.reduce((acc, curr) => acc + curr.totalStudents, 0);
  const activeStudents = TEACHER_STATS.reduce((acc, curr) => acc + curr.activeThisWeek, 0);
  const avgSchoolCompletion = Math.round(
    TEACHER_STATS.reduce((acc, curr) => acc + curr.completionRate, 0) / TEACHER_STATS.length
  );

  const handleExport = () => {
    sound.playCorrect();
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Teacher Hero Banner - Deep FPT Navy Palette */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#00529C] text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-white">
              Cố Vấn Tâm Lý & Giáo Viên Chủ Nhiệm
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-300 text-amber-950 text-xs font-bold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
              <span>Dữ liệu học kỳ 2026</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
            Dashboard Quản Lý Giáo Dục Giới Tính THCS FPT
          </h1>

          <p className="text-xs sm:text-sm text-sky-100 max-w-2xl font-normal leading-relaxed">
            Theo dõi tỷ lệ hoàn thành bài học, phân tích các chủ đề học sinh còn hiểu lầm hoặc lúng
            túng để kịp thời lồng ghép vào các tiết sinh hoạt lớp và tư vấn tâm lý.
          </p>
        </div>

        <button
          onClick={handleExport}
          className="px-5 py-3 rounded-2xl bg-[#F27123] hover:bg-[#e06217] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 shrink-0 self-start md:self-center"
        >
          <Download className="w-4 h-4" />
          <span>{downloadSuccess ? "Đã Xuất Báo Cáo PDF!" : "Xuất Báo Cáo Định Kỳ"}</span>
        </button>
      </div>

      {/* High-level School Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border-2 border-slate-100 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Tổng Học Sinh</span>
            <Users className="w-4 h-4 text-[#00529C]" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-slate-900">{totalStudents} em</p>
          <p className="text-[11px] text-emerald-600 font-bold">96% học sinh khối 6-9</p>
        </div>

        <div className="p-5 rounded-3xl bg-white border-2 border-slate-100 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Hoạt Động Tuần Này</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-emerald-600">{activeStudents} em</p>
          <p className="text-[11px] text-slate-500 font-medium">Trung bình 3.2 bài/tuần</p>
        </div>

        <div className="p-5 rounded-3xl bg-white border-2 border-slate-100 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Tỷ Lệ Hoàn Thành</span>
            <BookCheck className="w-4 h-4 text-[#F27123]" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-[#F27123]">{avgSchoolCompletion}%</p>
          <p className="text-[11px] text-emerald-600 font-bold">+12% so với tháng trước</p>
        </div>

        <div className="p-5 rounded-3xl bg-white border-2 border-slate-100 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Câu Hỏi Tâm Sự</span>
            <Sparkles className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-purple-600">75 câu</p>
          <p className="text-[11px] text-slate-500 font-medium">100% đã được phản hồi</p>
        </div>
      </div>

      {/* Class Filter & Insights */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Phân Tích Chi Tiết Theo Từng Lớp Học
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Nhận diện sớm các chủ đề kiến thức học sinh còn sai nhiều để điều chỉnh giáo án
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={selectedClass}
              onChange={(e) => {
                sound.playClick();
                setSelectedClass(e.target.value);
              }}
              className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Tất cả">Toàn bộ các lớp (6A1 - 9A1)</option>
              {TEACHER_STATS.map((s) => (
                <option key={s.className} value={s.className}>
                  Lớp {s.className} (Khối {s.grade})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Class Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStats.map((stat) => (
            <div
              key={stat.className}
              className="p-6 rounded-3xl bg-white border-2 border-slate-100 shadow-sm space-y-4 hover:border-blue-200 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-xl bg-blue-50 text-[#00529C] font-bold text-xs">
                    Lớp {stat.className} • Khối {stat.grade}
                  </span>
                  <span className="text-xs font-bold text-slate-600">
                    Sĩ số: {stat.activeThisWeek}/{stat.totalStudents}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-500">Tiến độ bài học</span>
                    <span className="text-[#00529C]">{stat.completionRate}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#00529C] to-sky-400 rounded-full"
                      style={{ width: `${stat.completionRate}%` }}
                    />
                  </div>
                </div>

                {/* Weakness Warning List */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold uppercase text-amber-700 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    <span>Chủ đề học sinh còn yếu / sai nhiều:</span>
                  </span>
                  <div className="space-y-1.5">
                    {stat.weakTopics.map((w, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-center justify-between text-xs"
                      >
                        <span className="font-semibold text-amber-950 truncate max-w-[170px]">
                          {w.topicName}
                        </span>
                        <span className="font-extrabold text-red-600 shrink-0">
                          {w.errorRate}% sai
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strengths */}
                <div className="space-y-1 pt-1 text-xs">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Điểm mạnh:</span>
                  <p className="text-slate-700 font-medium">{stat.topStrengths.join(", ")}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">
                  📩 {stat.recentQuestionsCount} câu hỏi cần giải đáp
                </span>
                <button
                  onClick={handleExport}
                  className="text-[#00529C] font-bold hover:underline"
                >
                  Xem chi tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested Classroom Lesson Action Plan */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-md space-y-4">
        <div className="flex items-center gap-2 text-amber-400">
          <GraduationCap className="w-5 h-5" />
          <h3 className="font-bold text-sm uppercase tracking-wider">
            Khuyến Nghị Hoạt Động Giờ Sinh Hoạt Lớp (FPT Methodology)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
            <span className="font-bold text-orange-400 block text-xs uppercase">
              1. Khối 6 & 7: Hoạt Động "Chiếc Hộp Bí Mật"
            </span>
            <p className="text-slate-300 leading-relaxed">
              Tổ chức cho học sinh đặt câu hỏi ẩn danh vào hộp giấy, sau đó giáo viên cùng học sinh
              bốc thăm và trao đổi khoa học về Quy tắc 5 ngón tay và biến đổi dậy thì.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
            <span className="font-bold text-sky-400 block text-xs uppercase">
              2. Khối 8: Diễn Án Tình Huống "Sự Đồng Thuận"
            </span>
            <p className="text-slate-300 leading-relaxed">
              Cho học sinh đóng vai các tình huống áp lực bạn bè và thực hành kỹ năng nói "KHÔNG" dứt
              khoát mà không làm tổn thương tình bạn.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
            <span className="font-bold text-emerald-400 block text-xs uppercase">
              3. Khối 9: Phòng Tuyến Không Gian Mạng
            </span>
            <p className="text-slate-300 leading-relaxed">
              Hướng dẫn thực hành bảo mật 2 lớp tài khoản MXH, nhận diện bẫy lừa đảo đòi ảnh nhạy
              cảm và lưu danh bạ khẩn cấp Tổng đài 111.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
