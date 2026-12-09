import React, { useState, useMemo } from 'react';
import { ExamSet, LeaderboardEntry } from '../types/exam';
import { formatDuration } from './LeaderboardModal';
import {
  buildStudentShareLink,
  getConfiguredSyncHubUrl,
  setConfiguredSyncHubUrl,
  DEFAULT_SYNC_HUB_URL,
} from '../utils/submissionSync';
import {
  BarChart3,
  X,
  Users,
  FileText,
  Search,
  Copy,
  Check,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  Clock,
  Award,
  ShieldAlert,
  ShieldCheck,
  Link2,
  Trash2,
  Download,
  Sparkles,
  UserCheck,
  BookOpen,
} from 'lucide-react';

interface StatisticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: LeaderboardEntry[];
  allExams: ExamSet[];
  selectedExamId: string;
  onRefreshSync: () => Promise<void>;
  isSyncing: boolean;
  lastSyncedAt: string | null;
  onDeleteEntry: (id: string) => void;
}

interface ExamStatGroup {
  examId: string;
  examTitle: string;
  submissions: LeaderboardEntry[];
  uniqueStudentCount: number;
  avgScore: number;
  highestScore: number;
  lowestScore: number;
}

interface StudentStatGroup {
  studentKey: string;
  studentName: string;
  className: string;
  submissions: LeaderboardEntry[];
  distinctExamsCount: number;
  avgScore: number;
  bestScore: number;
  totalViolations: number;
  latestSubmittedAt: string;
}

const VERCEL_DOMAIN_STORAGE_KEY = 'math12_vercel_domain_v1';

export const StatisticsModal: React.FC<StatisticsModalProps> = ({
  isOpen,
  onClose,
  entries,
  allExams,
  selectedExamId,
  onRefreshSync,
  isSyncing,
  lastSyncedAt,
  onDeleteEntry,
}) => {
  const [activeTab, setActiveTab] = useState<'by_exam' | 'by_student' | 'share_link'>('by_exam');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedExamFilter, setSelectedExamFilter] = useState<string>('all');
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>('all');
  const [expandedExamIds, setExpandedExamIds] = useState<Record<string, boolean>>({});
  const [expandedStudentKeys, setExpandedStudentKeys] = useState<Record<string, boolean>>({});

  // Share link states (supports teacher's custom vercel.app link like ontoan12-btxmn.vercel.app)
  const [studentAppDomain, setStudentAppDomain] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(VERCEL_DOMAIN_STORAGE_KEY);
      if (saved) return saved;
      if (typeof window !== 'undefined' && window.location.hostname.includes('vercel.app')) {
        return window.location.origin;
      }
    } catch {
      // ignore
    }
    return 'https://ontoan12-btxmn.vercel.app';
  });
  const [shareExamId, setShareExamId] = useState<string>(selectedExamId || 'de-so-01');
  const [syncHubUrl, setSyncHubUrl] = useState<string>(() => getConfiguredSyncHubUrl());
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [savedHubSuccess, setSavedHubSuccess] = useState<boolean>(false);

  React.useEffect(() => {
    if (selectedExamId) {
      setShareExamId(selectedExamId);
    }
  }, [selectedExamId]);

  // Distinct classes list
  const allClasses = useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => {
      if (e.className?.trim()) {
        set.add(e.className.trim().toUpperCase());
      }
    });
    return Array.from(set).sort();
  }, [entries]);

  // Filtered entries
  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((item) => {
      const matchClass =
        selectedClassFilter === 'all' ||
        item.className.trim().toUpperCase() === selectedClassFilter;
      const matchExam =
        selectedExamFilter === 'all' || item.examId === selectedExamFilter;
      const matchSearch =
        !q ||
        item.studentName.toLowerCase().includes(q) ||
        item.className.toLowerCase().includes(q) ||
        item.examTitle.toLowerCase().includes(q);
      return matchClass && matchExam && matchSearch;
    });
  }, [entries, searchQuery, selectedClassFilter, selectedExamFilter]);

  // 1. Thống kê danh sách học sinh làm theo từng đề
  const examGroups = useMemo<ExamStatGroup[]>(() => {
    const map = new Map<string, LeaderboardEntry[]>();
    for (const entry of filteredEntries) {
      const key = entry.examId || entry.examTitle;
      const list = map.get(key) || [];
      list.push(entry);
      map.set(key, list);
    }

    const groups: ExamStatGroup[] = [];
    map.forEach((subs, examId) => {
      const sortedSubs = [...subs].sort((a, b) => {
        if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
        return a.durationSeconds - b.durationSeconds;
      });
      const examObj = allExams.find((ex) => ex.id === examId);
      const examTitle = examObj?.title || sortedSubs[0]?.examTitle || examId;
      const uniqueStudents = new Set(
        sortedSubs.map(
          (s) => `${s.studentName.trim().toLowerCase()}|${s.className.trim().toLowerCase()}`
        )
      );
      const scores = sortedSubs.map((s) => s.totalScore);
      const sum = scores.reduce((a, b) => a + b, 0);
      groups.push({
        examId,
        examTitle,
        submissions: sortedSubs,
        uniqueStudentCount: uniqueStudents.size,
        avgScore: Math.round((sum / sortedSubs.length) * 100) / 100,
        highestScore: Math.max(...scores),
        lowestScore: Math.min(...scores),
      });
    });

    return groups.sort((a, b) => b.submissions.length - a.submissions.length);
  }, [filteredEntries, allExams]);

  // 2. Thống kê mỗi học sinh đã làm những đề nào
  const studentGroups = useMemo<StudentStatGroup[]>(() => {
    const map = new Map<string, LeaderboardEntry[]>();
    for (const entry of filteredEntries) {
      const normalizedName = entry.studentName.trim().toLowerCase();
      const normalizedClass = entry.className.trim().toLowerCase();
      const key = `${normalizedName}|${normalizedClass}`;
      const list = map.get(key) || [];
      list.push(entry);
      map.set(key, list);
    }

    const groups: StudentStatGroup[] = [];
    map.forEach((subs, studentKey) => {
      const sortedByTime = [...subs].sort((a, b) => {
        const tA = Date.parse(a.submittedAt || '') || 0;
        const tB = Date.parse(b.submittedAt || '') || 0;
        return tB - tA;
      });
      const latest = sortedByTime[0];
      const distinctExams = new Set(sortedByTime.map((s) => s.examId || s.examTitle));
      const scores = sortedByTime.map((s) => s.totalScore);
      const sum = scores.reduce((a, b) => a + b, 0);
      const totalViolations = sortedByTime.reduce(
        (acc, cur) => acc + (cur.violationCount || 0),
        0
      );

      groups.push({
        studentKey,
        studentName: latest.studentName,
        className: latest.className,
        submissions: sortedByTime,
        distinctExamsCount: distinctExams.size,
        avgScore: Math.round((sum / sortedByTime.length) * 100) / 100,
        bestScore: Math.max(...scores),
        totalViolations,
        latestSubmittedAt: latest.submittedAt,
      });
    });

    return groups.sort((a, b) => {
      if (b.distinctExamsCount !== a.distinctExamsCount) {
        return b.distinctExamsCount - a.distinctExamsCount;
      }
      return b.avgScore - a.avgScore;
    });
  }, [filteredEntries]);

  // Global KPI stats
  const totalUniqueStudents = useMemo(() => {
    const set = new Set(
      entries.map(
        (s) => `${s.studentName.trim().toLowerCase()}|${s.className.trim().toLowerCase()}`
      )
    );
    return set.size;
  }, [entries]);

  const totalUniqueExamsDone = useMemo(() => {
    const set = new Set(entries.map((s) => s.examId || s.examTitle));
    return set.size;
  }, [entries]);

  const overallAvgScore = useMemo(() => {
    if (entries.length === 0) return 0;
    const sum = entries.reduce((acc, cur) => acc + cur.totalScore, 0);
    return Math.round((sum / entries.length) * 100) / 100;
  }, [entries]);

  if (!isOpen) return null;

  const generatedStudentLink = buildStudentShareLink(
    studentAppDomain,
    shareExamId,
    syncHubUrl
  );

  const handleCopyShareLink = async () => {
    try {
      localStorage.setItem(VERCEL_DOMAIN_STORAGE_KEY, studentAppDomain.trim());
      await navigator.clipboard.writeText(generatedStudentLink);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Fallback copy
    }
  };

  const handleSaveHubUrl = () => {
    setConfiguredSyncHubUrl(syncHubUrl);
    setSavedHubSuccess(true);
    setTimeout(() => setSavedHubSuccess(false), 2000);
    onRefreshSync();
  };

  const handleExportCSV = () => {
    if (filteredEntries.length === 0) return;
    const headers = [
      'STT',
      'Họ và tên',
      'Lớp',
      'Tên đề',
      'Mã đề',
      'Tổng điểm',
      'Phần I',
      'Phần II',
      'Phần III',
      'Phần IV',
      'Thời gian làm',
      'Xếp loại',
      'Số lần vi phạm',
      'Thời gian nộp',
    ];
    const rows = filteredEntries.map((item, idx) => [
      idx + 1,
      `"${item.studentName.replace(/"/g, '""')}"`,
      `"${item.className.replace(/"/g, '""')}"`,
      `"${item.examTitle.replace(/"/g, '""')}"`,
      `"${item.examId}"`,
      item.totalScore.toFixed(2),
      item.part1Score.toFixed(2),
      item.part2Score.toFixed(2),
      item.part3Score.toFixed(2),
      item.part4Score.toFixed(2),
      formatDuration(item.durationSeconds),
      `"${item.rank}"`,
      item.violationCount || 0,
      `"${new Date(item.submittedAt).toLocaleString('vi-VN')}"`,
    ]);
    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `thong-ke-ket-qua-hoc-sinh-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const isExamExpanded = (examId: string, idx: number) => {
    if (expandedExamIds[examId] !== undefined) return expandedExamIds[examId];
    return idx === 0; // expand first exam by default
  };

  const isStudentExpanded = (studentKey: string, idx: number) => {
    if (expandedStudentKeys[studentKey] !== undefined) return expandedStudentKeys[studentKey];
    return idx < 3; // expand first 3 students by default
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#071126] rounded-2xl max-w-6xl w-full max-h-modal flex flex-col border border-cyan-500/40 shadow-2xl text-white overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-gradient-to-r from-[#071126] via-[#0b1f47] to-[#071126] border-b border-sky-900/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-[#040817] shadow-lg shrink-0">
              <BarChart3 className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-extrabold text-white tracking-tight">
                  Thống Kê Kết Quả Làm Bài Tức Thì
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>Đồng bộ trực tiếp</span>
                </span>
              </div>
              <p className="text-xs text-sky-300 mt-0.5 truncate">
                Theo dõi danh sách học sinh theo từng đề &amp; lịch sử các đề mỗi học sinh đã làm
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onRefreshSync}
              disabled={isSyncing}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#0b1739] hover:bg-sky-900 text-cyan-300 border border-cyan-500/40 text-xs font-bold flex items-center gap-1.5 transition-all"
              title="Cập nhật kết quả mới nhất từ học sinh"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Cập nhật ngay</span>
            </button>

            {filteredEntries.length > 0 && (
              <button
                type="button"
                onClick={handleExportCSV}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/50 text-xs font-bold flex items-center gap-1.5 transition-all"
                title="Tải file Excel / CSV bảng thống kê"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Xuất Excel (CSV)</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-[#0b1739] hover:bg-sky-900 text-sky-300 hover:text-white border border-sky-800 transition-colors"
              title="Đóng bảng thống kê"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Summary KPI Cards */}
        <div className="px-4 sm:px-6 py-3 bg-[#091530] border-b border-sky-900/70 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-2.5 sm:p-3 rounded-xl bg-[#0b1739] border border-sky-800/80 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] text-sky-300">Tổng lượt nộp bài</div>
              <div className="text-base sm:text-lg font-black text-white font-mono">
                {entries.length} lượt
              </div>
            </div>
          </div>

          <div className="p-2.5 sm:p-3 rounded-xl bg-[#0b1739] border border-sky-800/80 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] text-sky-300">Số học sinh đã làm</div>
              <div className="text-base sm:text-lg font-black text-emerald-300 font-mono">
                {totalUniqueStudents} học sinh
              </div>
            </div>
          </div>

          <div className="p-2.5 sm:p-3 rounded-xl bg-[#0b1739] border border-sky-800/80 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] text-sky-300">Số đề đã có bài làm</div>
              <div className="text-base sm:text-lg font-black text-violet-300 font-mono">
                {totalUniqueExamsDone} đề
              </div>
            </div>
          </div>

          <div className="p-2.5 sm:p-3 rounded-xl bg-[#0b1739] border border-sky-800/80 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] text-sky-300">Điểm trung bình chung</div>
              <div className="text-base sm:text-lg font-black text-amber-300 font-mono">
                {overallAvgScore.toFixed(2)} / 10
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs: 1. Thống kê theo Đề | 2. Thống kê theo Học sinh | 3. Gửi Link vercel.app cho học sinh */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#061024] border-b border-sky-900/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTab('by_exam')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-2 whitespace-nowrap transition-all ${
                activeTab === 'by_exam'
                  ? 'bg-gradient-to-r from-cyan-400 to-sky-400 text-[#040817] shadow-md'
                  : 'bg-[#0b1739] text-cyan-200 border border-cyan-500/35 hover:bg-cyan-500/15'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>1. Danh sách học sinh theo từng Đề ({examGroups.length} đề)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('by_student')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-2 whitespace-nowrap transition-all ${
                activeTab === 'by_student'
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-[#040817] shadow-md'
                  : 'bg-[#0b1739] text-emerald-200 border border-emerald-500/35 hover:bg-emerald-500/15'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>2. Mỗi học sinh đã làm những Đề nào ({studentGroups.length} HS)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('share_link')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-2 whitespace-nowrap transition-all ${
                activeTab === 'share_link'
                  ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-[#040817] shadow-md'
                  : 'bg-[#0b1739] text-amber-200 border border-amber-500/35 hover:bg-amber-500/15'
              }`}
            >
              <Link2 className="w-4 h-4 shrink-0" />
              <span>3. Tạo Link vercel.app gửi Học Sinh</span>
            </button>
          </div>

          {/* Search & Filters (shown on tab 1 & tab 2) */}
          {activeTab !== 'share_link' && (
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative flex-1 sm:w-52 min-w-[160px]">
                <Search className="w-3.5 h-3.5 text-sky-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tên HS, lớp, tên đề..."
                  className="w-full min-h-[36px] pl-8 pr-3 py-1 rounded-xl bg-[#0b1739] border border-sky-800 text-xs text-white placeholder-sky-400/60 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <select
                value={selectedClassFilter}
                onChange={(e) => setSelectedClassFilter(e.target.value)}
                className="min-h-[36px] px-2.5 py-1 rounded-xl bg-[#0b1739] border border-sky-800 text-xs font-bold text-sky-200 focus:outline-none focus:border-cyan-400"
              >
                <option value="all">Tất cả lớp</option>
                {allClasses.map((cls) => (
                  <option key={cls} value={cls}>
                    Lớp {cls}
                  </option>
                ))}
              </select>

              {activeTab === 'by_exam' && (
                <select
                  value={selectedExamFilter}
                  onChange={(e) => setSelectedExamFilter(e.target.value)}
                  className="min-h-[36px] px-2.5 py-1 rounded-xl bg-[#0b1739] border border-sky-800 text-xs font-bold text-sky-200 max-w-[180px] truncate focus:outline-none focus:border-cyan-400"
                >
                  <option value="all">Tất cả các đề</option>
                  {examGroups.map((g) => (
                    <option key={g.examId} value={g.examId}>
                      {g.examTitle} ({g.submissions.length})
                    </option>
                  ))}
                </select>
              )}
            </div>
          )}
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4">
          {activeTab === 'share_link' ? (
            /* TAB 3: TẠO LINK VERCEL.APP GỬI CHO HỌC SINH & CẤU HÌNH ĐỒNG BỘ */
            <div className="max-w-3xl mx-auto space-y-5">
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#0b1c42] to-[#08132c] border border-amber-400/50 space-y-4 shadow-lg">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
                    <Link2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-white">
                      Tạo Link Giao Bài Trên <code className="text-amber-300">vercel.app</code> Cho Học Sinh
                    </h3>
                    <p className="text-xs text-sky-200 mt-0.5 leading-relaxed">
                      Khi thầy/cô gửi đường link bên dưới cho học sinh, hệ thống sẽ mở đúng đề ôn tập được chọn. Ngay khi học sinh bấm <strong>Nộp Bài</strong>, kết quả điểm số, thời gian làm và số lần vi phạm sẽ tự động gửi trả về mục <strong>Thống Kê</strong> trên ứng dụng của thầy/cô tức thì.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-sky-200 mb-1.5">
                      1. Tên miền Vercel của thầy/cô (hoặc link web học sinh mở):
                    </label>
                    <input
                      type="text"
                      value={studentAppDomain}
                      onChange={(e) => setStudentAppDomain(e.target.value)}
                      placeholder="https://ontoan12-btxmn.vercel.app"
                      className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-[#061024] border border-sky-700 text-xs sm:text-sm font-mono text-amber-300 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sky-200 mb-1.5">
                      2. Chọn Đề muốn giao cho học sinh làm:
                    </label>
                    <select
                      value={shareExamId}
                      onChange={(e) => setShareExamId(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#061024] border border-sky-700 text-xs sm:text-sm font-bold text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="all">Để học sinh tự chọn đề trên trang</option>
                      {allExams.map((ex) => (
                        <option key={ex.id} value={ex.id}>
                          {ex.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Generated Share Link Box */}
                <div className="p-3.5 rounded-xl bg-[#050c1d] border border-cyan-500/40 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-cyan-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Đường link gửi cho học sinh (qua Zalo / Messenger / Lớp học):</span>
                    </span>
                    <span className="text-[11px] text-emerald-300 font-semibold">
                      Tự động trả điểm về app
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={generatedStudentLink}
                      className="flex-1 min-h-[42px] px-3 py-2 rounded-xl bg-[#091530] border border-sky-800 text-xs font-mono text-cyan-200 select-all focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleCopyShareLink}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-[#040817] font-black text-xs flex items-center justify-center gap-1.5 shrink-0 shadow-md transition-all"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="w-4 h-4 stroke-[2.5]" />
                          <span>Đã Sao Chép Link!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Sao Chép Link Giao Bài</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Advanced Sync Hub URL Configuration */}
              <div className="p-4 rounded-2xl bg-[#0b1739]/80 border border-sky-800/80 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h4 className="text-xs sm:text-sm font-extrabold text-sky-200">
                    Máy chủ nhận kết quả đồng bộ tức thì (Sync Hub URL)
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setSyncHubUrl(DEFAULT_SYNC_HUB_URL);
                      setConfiguredSyncHubUrl(DEFAULT_SYNC_HUB_URL);
                    }}
                    className="text-[11px] text-cyan-300 hover:underline font-semibold"
                  >
                    Khôi phục mặc định
                  </button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Mặc định, bản web trên <code className="text-amber-300">ontoan12-btxmn.vercel.app</code> đã được tích hợp sẵn địa chỉ máy chủ nhận điểm của thầy/cô. Khi học sinh truy cập trực tiếp <code className="text-amber-300">ontoan12-btxmn.vercel.app</code> hoặc qua link giao bài ở trên, kết quả làm bài đều tự động gửi về đây.
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    value={syncHubUrl}
                    onChange={(e) => setSyncHubUrl(e.target.value)}
                    className="flex-1 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#061024] border border-sky-800 text-xs font-mono text-sky-200 focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    type="button"
                    onClick={handleSaveHubUrl}
                    className="min-h-[38px] px-4 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/50 text-xs font-bold shrink-0 transition-all"
                  >
                    {savedHubSuccess ? 'Đã Lưu Cấu Hình!' : 'Lưu Máy Chủ Đồng Bộ'}
                  </button>
                </div>
              </div>
            </div>
          ) : filteredEntries.length === 0 ? (
            /* EMPTY STATE */
            <div className="p-8 sm:p-12 rounded-2xl bg-[#0b1739]/60 border border-sky-900/80 text-center space-y-3 max-w-xl mx-auto my-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 mx-auto">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-white">
                Chưa có kết quả bài làm nào trong danh sách thống kê
              </h3>
              <p className="text-xs text-sky-300 leading-relaxed">
                Khi học sinh làm bài trên link <code className="text-amber-300">vercel.app</code> hoặc trực tiếp trên ứng dụng và bấm <strong>Nộp Bài</strong>, kết quả sẽ tự động xuất hiện tức thì tại đây mà không cần tải lại trang.
              </p>
              <div className="pt-2 flex items-center justify-center gap-2.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setActiveTab('share_link')}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-[#040817] font-black text-xs flex items-center gap-1.5 shadow-md"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>Lấy Link vercel.app Gửi Học Sinh</span>
                </button>
                <button
                  type="button"
                  onClick={onRefreshSync}
                  className="px-4 py-2 rounded-xl bg-[#0b1739] hover:bg-sky-900 text-cyan-300 border border-cyan-500/40 font-bold text-xs flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  <span>Kiểm tra bài nộp mới</span>
                </button>
              </div>
            </div>
          ) : activeTab === 'by_exam' ? (
            /* TAB 1: THỐNG KÊ DANH SÁCH HỌC SINH LÀM THEO ĐỀ */
            <div className="space-y-3.5">
              {examGroups.map((group, idx) => {
                const expanded = isExamExpanded(group.examId, idx);
                return (
                  <div
                    key={group.examId}
                    className="rounded-2xl bg-[#0b1739]/90 border border-sky-800/80 overflow-hidden shadow-md"
                  >
                    {/* Exam Group Header */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedExamIds((prev) => ({
                          ...prev,
                          [group.examId]: !expanded,
                        }))
                      }
                      className="w-full px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#0d1e46] to-[#0b1739] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-left hover:bg-[#102454] transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {expanded ? (
                          <ChevronDown className="w-5 h-5 text-cyan-400 shrink-0" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-sky-400 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-xs font-black">
                              Đề #{idx + 1}
                            </span>
                            <h3 className="text-sm sm:text-base font-extrabold text-white truncate">
                              {group.examTitle}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap text-xs shrink-0">
                        <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-extrabold">
                          {group.uniqueStudentCount} học sinh ({group.submissions.length} lượt nộp)
                        </span>
                        <span className="px-2.5 py-1 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40 font-bold font-mono">
                          ĐTB: {group.avgScore.toFixed(2)}
                        </span>
                        <span className="px-2.5 py-1 rounded-xl bg-sky-500/20 text-sky-200 border border-sky-400/40 font-bold font-mono">
                          Cao nhất: {group.highestScore.toFixed(2)}
                        </span>
                      </div>
                    </button>

                    {/* Student List Table inside this Exam */}
                    {expanded && (
                      <div className="border-t border-sky-900/80 overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-[#071126] text-sky-300 border-b border-sky-900/80 uppercase text-[11px]">
                              <th className="py-2.5 px-3 font-extrabold">Hạng</th>
                              <th className="py-2.5 px-3 font-extrabold">Họ và tên học sinh</th>
                              <th className="py-2.5 px-3 font-extrabold">Lớp</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Tổng điểm</th>
                              <th className="py-2.5 px-3 font-extrabold text-center hidden md:table-cell">
                                Điểm từng phần (I / II / III / IV)
                              </th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Thời gian</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Giám sát</th>
                              <th className="py-2.5 px-3 font-extrabold text-right">Nộp lúc</th>
                              <th className="py-2.5 px-2 text-center">Xoá</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-sky-900/50">
                            {group.submissions.map((sub, sIdx) => (
                              <tr
                                key={sub.id}
                                className="hover:bg-sky-950/40 transition-colors"
                              >
                                <td className="py-2.5 px-3 font-mono font-bold text-sky-300">
                                  #{sIdx + 1}
                                </td>
                                <td className="py-2.5 px-3 font-extrabold text-white">
                                  {sub.studentName}
                                </td>
                                <td className="py-2.5 px-3">
                                  <span className="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-300 border border-sky-500/30 font-bold">
                                    {sub.className}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-center">
                                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-400/40 font-black font-mono text-xs sm:text-sm">
                                    {sub.totalScore.toFixed(2)}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-center font-mono text-slate-300 hidden md:table-cell">
                                  {sub.part1Score.toFixed(2)} / {sub.part2Score.toFixed(2)} /{' '}
                                  {sub.part3Score.toFixed(2)} / {sub.part4Score.toFixed(2)}
                                </td>
                                <td className="py-2.5 px-3 text-center font-mono text-sky-200 whitespace-nowrap">
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-cyan-400" />
                                    {formatDuration(sub.durationSeconds)}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-center">
                                  {(sub.violationCount || 0) > 0 ? (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold text-[11px]">
                                      <ShieldAlert className="w-3 h-3 text-rose-400" />
                                      {sub.violationCount} vi phạm
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold text-[11px]">
                                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                                       nghiêm túc
                                    </span>
                                  )}
                                </td>
                                <td className="py-2.5 px-3 text-right font-mono text-[11px] text-sky-300 whitespace-nowrap">
                                  {new Date(sub.submittedAt).toLocaleString('vi-VN', {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                    day: '2-digit',
                                    month: '2-digit',
                                  })}
                                </td>
                                <td className="py-2.5 px-2 text-center">
                                  <button
                                    type="button"
                                    onClick={() => onDeleteEntry(sub.id)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-950/50 transition-colors"
                                    title="Xoá lượt nộp bài này"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* TAB 2: THỐNG KÊ MỖI HỌC SINH LÀM NHỮNG ĐỀ NÀO */
            <div className="space-y-3.5">
              {studentGroups.map((student, idx) => {
                const expanded = isStudentExpanded(student.studentKey, idx);
                return (
                  <div
                    key={student.studentKey}
                    className="rounded-2xl bg-[#0b1739]/90 border border-sky-800/80 overflow-hidden shadow-md"
                  >
                    {/* Student Header Row */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedStudentKeys((prev) => ({
                          ...prev,
                          [student.studentKey]: !expanded,
                        }))
                      }
                      className="w-full px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#0a1d3b] to-[#0b1739] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-left hover:bg-[#10254a] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {expanded ? (
                          <ChevronDown className="w-5 h-5 text-emerald-400 shrink-0" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-sky-400 shrink-0" />
                        )}
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 font-black shrink-0">
                          <UserCheck className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm sm:text-base font-extrabold text-white">
                              {student.studentName}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-xs font-black">
                              Lớp {student.className}
                            </span>
                          </div>
                          <div className="text-[11px] text-sky-300 mt-0.5 truncate">
                            Các đề đã làm:{' '}
                            <strong className="text-emerald-300">
                              {Array.from(
                                new Set(student.submissions.map((s) => s.examTitle))
                              ).join(' • ')}
                            </strong>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap text-xs shrink-0">
                        <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-extrabold">
                          Đã làm {student.distinctExamsCount} đề ({student.submissions.length} lần nộp)
                        </span>
                        <span className="px-2.5 py-1 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40 font-bold font-mono">
                          ĐTB: {student.avgScore.toFixed(2)}
                        </span>
                        <span className="px-2.5 py-1 rounded-xl bg-cyan-500/20 text-cyan-200 border border-cyan-400/40 font-bold font-mono">
                          Cao nhất: {student.bestScore.toFixed(2)}
                        </span>
                      </div>
                    </button>

                    {/* List of Exams done by this Student */}
                    {expanded && (
                      <div className="border-t border-sky-900/80 overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-[#071126] text-sky-300 border-b border-sky-900/80 uppercase text-[11px]">
                              <th className="py-2.5 px-3 font-extrabold">STT</th>
                              <th className="py-2.5 px-3 font-extrabold">Tên Đề Đã Làm</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Tổng điểm</th>
                              <th className="py-2.5 px-3 font-extrabold text-center hidden md:table-cell">
                                Điểm từng phần (I / II / III / IV)
                              </th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Xếp loại</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Thời gian làm</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Giám sát</th>
                              <th className="py-2.5 px-3 font-extrabold text-right">Thời điểm nộp</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-sky-900/50">
                            {student.submissions.map((sub, eIdx) => (
                              <tr
                                key={sub.id}
                                className="hover:bg-sky-950/40 transition-colors"
                              >
                                <td className="py-2.5 px-3 font-mono font-bold text-sky-300">
                                  #{eIdx + 1}
                                </td>
                                <td className="py-2.5 px-3 font-extrabold text-cyan-200">
                                  {sub.examTitle}
                                </td>
                                <td className="py-2.5 px-3 text-center">
                                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-400/40 font-black font-mono text-xs sm:text-sm">
                                    {sub.totalScore.toFixed(2)}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-center font-mono text-slate-300 hidden md:table-cell">
                                  {sub.part1Score.toFixed(2)} / {sub.part2Score.toFixed(2)} /{' '}
                                  {sub.part3Score.toFixed(2)} / {sub.part4Score.toFixed(2)}
                                </td>
                                <td className="py-2.5 px-3 text-center">
                                  <span className="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-200 border border-sky-400/30 font-bold text-[11px]">
                                    {sub.rank}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-center font-mono text-sky-200 whitespace-nowrap">
                                  {formatDuration(sub.durationSeconds)}
                                </td>
                                <td className="py-2.5 px-3 text-center">
                                  {(sub.violationCount || 0) > 0 ? (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold text-[11px]">
                                      <ShieldAlert className="w-3 h-3 text-rose-400" />
                                      {sub.violationCount} lần
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold text-[11px]">
                                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                                      0 vi phạm
                                    </span>
                                  )}
                                </td>
                                <td className="py-2.5 px-3 text-right font-mono text-[11px] text-sky-300 whitespace-nowrap">
                                  {new Date(sub.submittedAt).toLocaleString('vi-VN', {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                    day: '2-digit',
                                    month: '2-digit',
                                  })}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#091530] border-t border-sky-900/80 flex items-center justify-between gap-3 text-xs text-sky-300 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span>
              Trạng thái:{' '}
              <strong className="text-emerald-300">
                Tự động nhận bài nộp tức thì từ link vercel.app &amp; mọi thiết bị
              </strong>
            </span>
            {lastSyncedAt && (
              <span className="text-[11px] text-sky-400 font-mono">
                (Cập nhật lúc {lastSyncedAt})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#0b1739] hover:bg-sky-900 text-white font-bold border border-sky-800 transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
