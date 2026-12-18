import React, { useState, useEffect, useMemo, useRef } from 'react';
import { LESSON_CHAPTERS, LessonInfo } from '../data/lessons';
import { LESSON_CHAPTERS_11 } from '../data/lessons11';
import {
  getTheoryByLessonId,
  TheoryCallout,
  TheoryFigure,
} from '../data/theoryCatalog';
import { MathRenderer } from './MathRenderer';
import {
  X,
  BookOpen,
  FileCheck2,
  BookmarkCheck,
  Sparkles,
  CheckCircle2,
  ListChecks,
  Lightbulb,
  AlertCircle,
  Compass,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Image as ImageIcon,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Search,
  Sun,
  Moon,
  PanelLeft,
} from 'lucide-react';

interface LessonCatalogModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedExamId: string;
  onSelectLessonExam: (examId: string) => void;
  initialLessonId?: string;
  initialTab?: 'theory' | 'exams';
  initialGrade?: 11 | 12;
}

type TheoryFontSize = 'normal' | 'large' | 'xlarge';
type ReaderTheme = 'dark' | 'light';

const THEORY_FONT_STORAGE_KEY = 'math_theory_font_size_v1';
const THEORY_THEME_STORAGE_KEY = 'math_theory_theme_v1';

interface ReaderTypography {
  heading: string;
  boxTitle: string;
  body: string;
  formula: string;
  callout: string;
  caption: string;
}

const TYPOGRAPHY_SCALE: Record<TheoryFontSize, ReaderTypography> = {
  normal: {
    heading: 'text-xl sm:text-2xl',
    boxTitle: 'text-lg sm:text-xl',
    body: 'text-[16px] sm:text-[17px] leading-[1.8]',
    formula: 'text-[17px] sm:text-[19px] [&_.katex]:text-[1.15em]',
    callout: 'text-[15px] sm:text-[16px] leading-[1.75]',
    caption: 'text-xs sm:text-sm',
  },
  large: {
    heading: 'text-2xl sm:text-[28px]',
    boxTitle: 'text-xl sm:text-[22px]',
    body: 'text-[18px] sm:text-[20px] leading-[1.85]',
    formula: 'text-[19px] sm:text-[22px] [&_.katex]:text-[1.22em]',
    callout: 'text-[17px] sm:text-[18px] leading-[1.8]',
    caption: 'text-sm sm:text-base',
  },
  xlarge: {
    heading: 'text-[26px] sm:text-[32px]',
    boxTitle: 'text-[22px] sm:text-[25px]',
    body: 'text-[20px] sm:text-[22px] leading-[1.9]',
    formula: 'text-[21px] sm:text-[25px] [&_.katex]:text-[1.28em]',
    callout: 'text-[19px] sm:text-[20px] leading-[1.85]',
    caption: 'text-base sm:text-lg',
  },
};

const getCalloutMeta = (type: TheoryCallout['type'], isLight: boolean) => {
  switch (type) {
    case 'chu-y':
      return {
        defaultTitle: 'Chú ý',
        icon: AlertCircle,
        container: isLight
          ? 'bg-amber-50 border-amber-300/90 text-slate-900'
          : 'bg-amber-950/35 border-amber-400/40 text-amber-50',
        titleText: isLight ? 'text-amber-800' : 'text-amber-300',
        iconColor: isLight ? 'text-amber-600' : 'text-amber-400',
        bulletColor: isLight ? 'text-amber-600' : 'text-amber-400',
      };
    case 'nhan-xet':
      return {
        defaultTitle: 'Nhận xét',
        icon: Lightbulb,
        container: isLight
          ? 'bg-sky-50 border-sky-300/90 text-slate-900'
          : 'bg-sky-950/45 border-sky-400/40 text-sky-50',
        titleText: isLight ? 'text-sky-800' : 'text-sky-300',
        iconColor: isLight ? 'text-sky-600' : 'text-sky-400',
        bulletColor: isLight ? 'text-sky-600' : 'text-sky-400',
      };
    case 'y-nghia':
      return {
        defaultTitle: 'Ý nghĩa hình học / thực tiễn',
        icon: Compass,
        container: isLight
          ? 'bg-emerald-50 border-emerald-300/90 text-slate-900'
          : 'bg-emerald-950/35 border-emerald-400/40 text-emerald-50',
        titleText: isLight ? 'text-emerald-800' : 'text-emerald-300',
        iconColor: isLight ? 'text-emerald-600' : 'text-emerald-400',
        bulletColor: isLight ? 'text-emerald-600' : 'text-emerald-400',
      };
    case 'ghi-nho':
    default:
      return {
        defaultTitle: 'Ghi nhớ',
        icon: Sparkles,
        container: isLight
          ? 'bg-violet-50 border-violet-300/90 text-slate-900'
          : 'bg-violet-950/35 border-violet-400/40 text-violet-50',
        titleText: isLight ? 'text-violet-800' : 'text-violet-300',
        iconColor: isLight ? 'text-violet-600' : 'text-violet-400',
        bulletColor: isLight ? 'text-violet-600' : 'text-violet-400',
      };
  }
};

const TheoryCalloutCard: React.FC<{
  callout: TheoryCallout;
  typo: ReaderTypography;
  isLight: boolean;
}> = ({ callout, typo, isLight }) => {
  const meta = getCalloutMeta(callout.type, isLight);
  const Icon = meta.icon;
  return (
    <div className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${meta.container}`}>
      <div className={`flex items-center gap-2 font-extrabold text-sm sm:text-base ${meta.titleText}`}>
        <Icon className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${meta.iconColor}`} />
        <span className="min-w-0">
          <MathRenderer content={callout.title || meta.defaultTitle} />
        </span>
      </div>
      <ul className="space-y-2.5">
        {callout.items.map((item, idx) => (
          <li
            key={idx}
            className={`flex items-start gap-2.5 ${typo.callout} ${
              isLight
                ? 'text-slate-800 [&_.katex]:text-slate-950'
                : 'text-slate-100 [&_.katex]:text-cyan-100'
            }`}
          >
            <span className={`font-black shrink-0 mt-0.5 ${meta.bulletColor}`}>•</span>
            <div className="flex-1 min-w-0">
              <MathRenderer content={item} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

const TheoryFigureCard: React.FC<{
  figure: TheoryFigure;
  onZoom: (fig: TheoryFigure) => void;
  typo: ReaderTypography;
  isLight: boolean;
}> = ({ figure, onZoom, typo, isLight }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <figure
      className={`rounded-2xl border overflow-hidden ${
        isLight
          ? 'bg-slate-50 border-slate-200'
          : 'bg-[#091530] border-sky-800/70'
      }`}
    >
      <div className="bg-white p-4 sm:p-6 flex flex-col items-center justify-center relative">
        {imgError ? (
          <div className="py-12 px-6 text-center text-slate-500 flex flex-col items-center gap-2">
            <ImageIcon className="w-8 h-8 text-slate-400" />
            <span className="text-sm font-medium">
              <MathRenderer content={figure.caption} />
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onZoom(figure)}
            className="group relative w-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-xl cursor-zoom-in"
            title="Nhấn để phóng to hình minh hoạ"
          >
            <img
              src={figure.src}
              alt={figure.caption.replace(/\$/g, '')}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="max-h-[360px] sm:max-h-[460px] w-auto max-w-full object-contain rounded-lg transition-transform duration-200 group-hover:scale-[1.015]"
            />
          </button>
        )}
      </div>

      <figcaption
        className={`px-4 sm:px-6 py-3 flex items-center justify-between gap-3 border-t ${
          isLight
            ? 'border-slate-200 bg-slate-50 text-slate-700'
            : 'border-sky-900/70 bg-[#071126] text-sky-200'
        }`}
      >
        <div className="flex items-start gap-2 min-w-0">
          <ImageIcon className={`w-4 h-4 shrink-0 mt-1 ${isLight ? 'text-sky-600' : 'text-cyan-400'}`} />
          <span className={`${typo.caption} leading-snug`}>
            <strong className={isLight ? 'text-slate-900 [&_.katex]:text-slate-950' : 'text-white [&_.katex]:text-cyan-100'}>
              <MathRenderer content={figure.caption} />
            </strong>
            {figure.source ? (
              <span className={isLight ? 'text-slate-500' : 'text-sky-400/90'}>
                {' '}· {figure.source}
              </span>
            ) : null}
          </span>
        </div>
        {!imgError && (
          <button
            type="button"
            onClick={() => onZoom(figure)}
            className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors ${
              isLight
                ? 'bg-sky-600 hover:bg-sky-700 text-white'
                : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-400/40'
            }`}
          >
            <ZoomIn className="w-4 h-4 shrink-0" />
            <span>Phóng to</span>
          </button>
        )}
      </figcaption>
    </figure>
  );
};

export const LessonCatalogModal: React.FC<LessonCatalogModalProps> = ({
  isOpen,
  onClose,
  selectedExamId,
  onSelectLessonExam,
  initialLessonId,
  initialTab,
  initialGrade,
}) => {
  const [activeGrade, setActiveGrade] = useState<11 | 12>(initialGrade ?? 12);
  const [viewMode, setViewMode] = useState<'catalog' | 'theory'>(
    initialTab === 'theory' ? 'theory' : 'catalog'
  );
  const [activeChapterId, setActiveChapterId] = useState<string>('all');
  const [activeTheoryLessonId, setActiveTheoryLessonId] = useState<string>(
    initialLessonId || LESSON_CHAPTERS[0]?.lessons[0]?.id || 'bai-1'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sidebarSearch, setSidebarSearch] = useState<string>('');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  const [theoryFontSize, setTheoryFontSize] = useState<TheoryFontSize>(() => {
    try {
      const saved = localStorage.getItem(THEORY_FONT_STORAGE_KEY);
      if (saved === 'normal' || saved === 'large' || saved === 'xlarge') return saved;
    } catch {
      // ignore
    }
    return 'large';
  });

  const [readerTheme, setReaderTheme] = useState<ReaderTheme>(() => {
    try {
      const saved = localStorage.getItem(THEORY_THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore
    }
    return 'dark';
  });

  const [zoomedFigure, setZoomedFigure] = useState<TheoryFigure | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const readerScrollRef = useRef<HTMLDivElement | null>(null);

  const currentChapters = activeGrade === 11 ? LESSON_CHAPTERS_11 : LESSON_CHAPTERS;
  const flatLessons = useMemo<LessonInfo[]>(
    () => currentChapters.flatMap((ch) => ch.lessons),
    [currentChapters]
  );

  useEffect(() => {
    try {
      localStorage.setItem(THEORY_FONT_STORAGE_KEY, theoryFontSize);
    } catch {
      // ignore
    }
  }, [theoryFontSize]);

  useEffect(() => {
    try {
      localStorage.setItem(THEORY_THEME_STORAGE_KEY, readerTheme);
    } catch {
      // ignore
    }
  }, [readerTheme]);

  // Sync state when modal opens
  useEffect(() => {
    if (!isOpen) return;
    const inferredGrade: 11 | 12 =
      initialGrade ?? (initialLessonId?.startsWith('g11-') ? 11 : 12);
    setActiveGrade(inferredGrade);
    setActiveChapterId('all');
    setSearchQuery('');
    setSidebarSearch('');
    setIsMobileSidebarOpen(false);

    const chapters = inferredGrade === 11 ? LESSON_CHAPTERS_11 : LESSON_CHAPTERS;
    const allInGrade = chapters.flatMap((c) => c.lessons);
    const matchedLesson =
      (initialLessonId && allInGrade.find((l) => l.id === initialLessonId)) ||
      allInGrade.find((l) => l.practiceExams.some((ex) => ex.id === selectedExamId)) ||
      allInGrade[0];

    if (matchedLesson) {
      setActiveTheoryLessonId(matchedLesson.id);
    }

    setViewMode(initialTab === 'theory' ? 'theory' : 'catalog');
  }, [isOpen, initialGrade, initialLessonId, initialTab, selectedExamId]);

  // Keep activeTheoryLessonId valid when switching grade
  useEffect(() => {
    if (!flatLessons.some((l) => l.id === activeTheoryLessonId) && flatLessons[0]) {
      setActiveTheoryLessonId(flatLessons[0].id);
    }
  }, [flatLessons, activeTheoryLessonId]);

  // Scroll theory reader to top when switching lesson
  useEffect(() => {
    if (viewMode === 'theory' && readerScrollRef.current) {
      readerScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeTheoryLessonId, viewMode]);

  // Keyboard Escape support
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedFigure) {
          setZoomedFigure(null);
          setZoomScale(1);
        } else if (isMobileSidebarOpen) {
          setIsMobileSidebarOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, zoomedFigure, isMobileSidebarOpen, onClose]);

  const activeLesson = useMemo(
    () => flatLessons.find((l) => l.id === activeTheoryLessonId) || flatLessons[0],
    [flatLessons, activeTheoryLessonId]
  );

  const activeLessonIndex = useMemo(
    () => flatLessons.findIndex((l) => l.id === activeLesson?.id),
    [flatLessons, activeLesson]
  );

  const prevLesson = activeLessonIndex > 0 ? flatLessons[activeLessonIndex - 1] : null;
  const nextLesson =
    activeLessonIndex >= 0 && activeLessonIndex < flatLessons.length - 1
      ? flatLessons[activeLessonIndex + 1]
      : null;

  const activeTheory = useMemo(
    () => (activeLesson ? getTheoryByLessonId(activeLesson.id) : undefined),
    [activeLesson]
  );

  const filteredCatalogChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base =
      activeChapterId === 'all'
        ? currentChapters
        : currentChapters.filter((ch) => ch.id === activeChapterId);

    if (!q) return base;
    return base
      .map((ch) => ({
        ...ch,
        lessons: ch.lessons.filter(
          (l) =>
            l.fullName.toLowerCase().includes(q) ||
            l.title.toLowerCase().includes(q) ||
            l.code.toLowerCase().includes(q) ||
            ch.title.toLowerCase().includes(q) ||
            ch.code.toLowerCase().includes(q)
        ),
      }))
      .filter((ch) => ch.lessons.length > 0);
  }, [currentChapters, activeChapterId, searchQuery]);

  const filteredSidebarChapters = useMemo(() => {
    const q = sidebarSearch.trim().toLowerCase();
    if (!q) return currentChapters;
    return currentChapters
      .map((ch) => ({
        ...ch,
        lessons: ch.lessons.filter(
          (l) =>
            l.fullName.toLowerCase().includes(q) ||
            l.title.toLowerCase().includes(q) ||
            l.code.toLowerCase().includes(q)
        ),
      }))
      .filter((ch) => ch.lessons.length > 0);
  }, [currentChapters, sidebarSearch]);

  if (!isOpen) return null;

  const typo = TYPOGRAPHY_SCALE[theoryFontSize];
  const isLight = readerTheme === 'light';
  const totalLessonCount = flatLessons.length;

  const handleGradeSwitch = (grade: 11 | 12) => {
    if (grade === activeGrade) return;
    setActiveGrade(grade);
    setActiveChapterId('all');
    const nextChapters = grade === 11 ? LESSON_CHAPTERS_11 : LESSON_CHAPTERS;
    const first = nextChapters[0]?.lessons[0];
    if (first) setActiveTheoryLessonId(first.id);
  };

  const openLessonTheory = (lessonId: string) => {
    setActiveTheoryLessonId(lessonId);
    setViewMode('theory');
    setIsMobileSidebarOpen(false);
  };

  const handleChooseExam = (examId: string) => {
    onSelectLessonExam(examId);
    onClose();
  };

  const openZoomFigure = (fig: TheoryFigure) => {
    setZoomedFigure(fig);
    setZoomScale(1);
  };

  const scrollToSection = (idx: number) => {
    const el = document.getElementById(`theory-section-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-2.5 lg:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div
        className={`w-full h-full sm:w-[98vw] sm:max-w-[1440px] sm:h-[96dvh] sm:rounded-2xl flex flex-col overflow-hidden shadow-2xl border-0 sm:border ${
          viewMode === 'theory' && isLight
            ? 'bg-white text-slate-900 sm:border-slate-300'
            : 'bg-[#071126] text-white sm:border-sky-800/80'
        }`}
      >
        {/* ======================== TOP BAR ======================== */}
        {viewMode === 'theory' ? (
          <header
            className={`px-3 sm:px-5 py-2.5 sm:py-3 border-b flex items-center justify-between gap-2 sm:gap-4 shrink-0 ${
              isLight
                ? 'bg-slate-50 border-slate-200 text-slate-900'
                : 'bg-[#060f24] border-sky-900/80 text-white'
            }`}
          >
            {/* Left controls: Back to catalog + mobile sidebar + lesson title */}
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setViewMode('catalog')}
                className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors ${
                  isLight
                    ? 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300'
                    : 'bg-[#0b1739] hover:bg-sky-900 text-sky-200 border border-sky-800'
                }`}
                title="Quay lại danh sách toàn bộ bài học & đề ôn"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Danh sách bài học</span>
                <span className="sm:hidden">Mục lục</span>
              </button>

              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen((v) => !v)}
                className={`lg:hidden min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors ${
                  isLight
                    ? 'bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200'
                    : 'bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-500/40'
                }`}
                title="Mở nhanh danh sách các bài học"
              >
                <PanelLeft className="w-4 h-4 shrink-0" />
                <span>Chọn bài</span>
              </button>

              {activeLesson && (
                <div className="hidden md:flex items-center gap-2 min-w-0 pl-1">
                  <span
                    className={`text-xs font-bold shrink-0 ${
                      isLight ? 'text-sky-700' : 'text-cyan-300'
                    }`}
                  >
                    Toán {activeGrade}
                  </span>
                  <span className={isLight ? 'text-slate-300' : 'text-sky-700'}>/</span>
                  <span className="text-sm sm:text-base font-extrabold truncate">
                    {activeLesson.fullName}
                  </span>
                </div>
              )}
            </div>

            {/* Right controls: Font Size (A / A+ / A++), Light/Dark Paper, Close */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Font Size Control */}
              <div
                className={`flex items-center p-1 rounded-xl border ${
                  isLight
                    ? 'bg-white border-slate-300'
                    : 'bg-[#0b1739] border-sky-800'
                }`}
                role="group"
                aria-label="Chọn cỡ chữ lý thuyết"
              >
                {(
                  [
                    { id: 'normal', label: 'A', title: 'Cỡ chữ tiêu chuẩn' },
                    { id: 'large', label: 'A+', title: 'Cỡ chữ to rõ (khuyên dùng)' },
                    { id: 'xlarge', label: 'A++', title: 'Cỡ chữ siêu lớn' },
                  ] as const
                ).map((sz) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => setTheoryFontSize(sz.id)}
                    title={sz.title}
                    className={`min-w-[34px] sm:min-w-[38px] min-h-[34px] px-2 py-1 rounded-lg text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap ${
                      theoryFontSize === sz.id
                        ? isLight
                          ? 'bg-sky-600 text-white'
                          : 'bg-cyan-400 text-[#040817]'
                        : isLight
                        ? 'text-slate-600 hover:text-slate-950'
                        : 'text-sky-300 hover:text-white'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>

              {/* Reading Paper Theme Switch (Dark / Light SGK Paper) */}
              <button
                type="button"
                onClick={() => setReaderTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors ${
                  isLight
                    ? 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900'
                    : 'bg-amber-400/15 hover:bg-amber-400/25 text-amber-200 border-amber-400/40'
                }`}
                title={
                  isLight
                    ? 'Chuyển sang nền tối dịu mắt'
                    : 'Chuyển sang nền sáng kiểu trang sách giáo khoa'
                }
              >
                {isLight ? (
                  <>
                    <Moon className="w-4 h-4 shrink-0" />
                    <span className="hidden sm:inline">Nền tối</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-4 h-4 shrink-0" />
                    <span className="hidden sm:inline">Nền sáng SGK</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border transition-colors ${
                  isLight
                    ? 'bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-950 border-slate-300'
                    : 'bg-[#0b1739] hover:bg-sky-900 text-sky-300 hover:text-white border-sky-800'
                }`}
                title="Đóng màn hình lý thuyết"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>
        ) : (
          /* ======================== CATALOG HEADER ======================== */
          <header className="px-4 sm:px-6 py-3.5 bg-[#060f24] border-b border-sky-900/80 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-[#040817] shrink-0">
                <BookOpen className="w-5 h-5 stroke-[2.4]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-xl font-extrabold text-white tracking-tight truncate">
                  {activeGrade === 11
                    ? 'Toán 11 — Lý Thuyết & Đề Ôn Tập SGK'
                    : 'Toán 12 — Lý Thuyết & Đề Ôn Tập SGK'}
                </h2>
                <p className="text-xs sm:text-sm text-sky-300 truncate">
                  Kết nối tri thức · {totalLessonCount} bài học · {totalLessonCount * 2} đề luyện tập
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {activeLesson && (
                <button
                  type="button"
                  onClick={() => setViewMode('theory')}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#040817] text-xs sm:text-sm font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <BookmarkCheck className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline">Đọc Lý thuyết toàn màn hình</span>
                  <span className="sm:hidden">Đọc Lý thuyết</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-[#0b1739] hover:bg-sky-900 text-sky-300 hover:text-white border border-sky-800 transition-colors"
                title="Đóng"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>
        )}

        {/* ======================== BODY ======================== */}
        {viewMode === 'theory' ? (
          /* ---------- MODE A: FULL-SCREEN SPACIOUS THEORY READER ---------- */
          <div className="flex-1 min-h-0 flex relative overflow-hidden">
            {/* Desktop Left Lesson Sidebar */}
            <aside
              className={`hidden lg:flex flex-col w-[305px] xl:w-[330px] shrink-0 border-r ${
                isLight
                  ? 'bg-slate-50 border-slate-200'
                  : 'bg-[#060f24] border-sky-900/70'
              }`}
            >
              {/* Grade Switcher + Search inside Sidebar */}
              <div
                className={`p-3.5 space-y-2.5 border-b ${
                  isLight ? 'border-slate-200' : 'border-sky-900/70'
                }`}
              >
                <div
                  className={`grid grid-cols-2 gap-1 p-1 rounded-xl ${
                    isLight ? 'bg-slate-200/80' : 'bg-[#0b1739]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleGradeSwitch(12)}
                    className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap ${
                      activeGrade === 12
                        ? isLight
                          ? 'bg-white text-sky-700 shadow-xs'
                          : 'bg-emerald-400 text-[#040817]'
                        : isLight
                        ? 'text-slate-600 hover:text-slate-900'
                        : 'text-sky-300 hover:text-white'
                    }`}
                  >
                    Toán 12 (26 bài)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGradeSwitch(11)}
                    className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap ${
                      activeGrade === 11
                        ? isLight
                          ? 'bg-white text-violet-700 shadow-xs'
                          : 'bg-violet-400 text-[#040817]'
                        : isLight
                        ? 'text-slate-600 hover:text-slate-900'
                        : 'text-sky-300 hover:text-white'
                    }`}
                  >
                    Toán 11 (43 bài)
                  </button>
                </div>

                <div className="relative">
                  <Search
                    className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${
                      isLight ? 'text-slate-400' : 'text-sky-400'
                    }`}
                  />
                  <input
                    type="text"
                    value={sidebarSearch}
                    onChange={(e) => setSidebarSearch(e.target.value)}
                    placeholder="Tìm nhanh bài học..."
                    className={`w-full min-h-[38px] pl-9 pr-3 py-1.5 rounded-xl border text-xs sm:text-sm focus:outline-none ${
                      isLight
                        ? 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-sky-500'
                        : 'bg-[#0b1739] border-sky-800 text-white placeholder-sky-400/60 focus:border-cyan-400'
                    }`}
                  />
                </div>
              </div>

              {/* Scrollable Chapter & Lesson Tree */}
              <nav className="flex-1 overflow-y-auto p-3 space-y-4">
                {filteredSidebarChapters.map((ch) => (
                  <div key={ch.id} className="space-y-1">
                    <div
                      className={`px-2 py-1 text-xs font-extrabold tracking-tight ${
                        isLight ? 'text-slate-500' : 'text-sky-400'
                      }`}
                    >
                      {ch.code} · {ch.title}
                    </div>
                    {ch.lessons.map((lesson) => {
                      const isActive = lesson.id === activeLesson?.id;
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => openLessonTheory(lesson.id)}
                          className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors leading-snug ${
                            isActive
                              ? isLight
                                ? 'bg-sky-600 text-white font-bold'
                                : 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50 font-bold'
                              : isLight
                              ? 'text-slate-700 hover:bg-slate-200/70'
                              : 'text-slate-300 hover:bg-[#0b1739] hover:text-white'
                          }`}
                        >
                          {lesson.fullName}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </nav>
            </aside>

            {/* Mobile / Tablet Slide-Over Lesson Picker */}
            {isMobileSidebarOpen && (
              <div className="lg:hidden absolute inset-0 z-30 flex">
                <div
                  className={`w-[86%] max-w-[340px] h-full flex flex-col border-r shadow-2xl ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900'
                      : 'bg-[#060f24] border-sky-800 text-white'
                  }`}
                >
                  <div
                    className={`p-3.5 border-b flex items-center justify-between gap-2 ${
                      isLight ? 'border-slate-200' : 'border-sky-900'
                    }`}
                  >
                    <span className="text-sm font-extrabold">Chọn bài học Lý thuyết</span>
                    <button
                      type="button"
                      onClick={() => setIsMobileSidebarOpen(false)}
                      className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border ${
                        isLight
                          ? 'bg-white border-slate-300 text-slate-700'
                          : 'bg-[#0b1739] border-sky-800 text-sky-300'
                      }`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div
                    className={`p-3 space-y-2 border-b ${
                      isLight ? 'border-slate-200' : 'border-sky-900'
                    }`}
                  >
                    <div
                      className={`grid grid-cols-2 gap-1 p-1 rounded-xl ${
                        isLight ? 'bg-slate-200/80' : 'bg-[#0b1739]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleGradeSwitch(12)}
                        className={`min-h-[36px] rounded-lg text-xs font-extrabold ${
                          activeGrade === 12
                            ? isLight
                              ? 'bg-white text-sky-700'
                              : 'bg-emerald-400 text-[#040817]'
                            : isLight
                            ? 'text-slate-600'
                            : 'text-sky-300'
                        }`}
                      >
                        Toán 12
                      </button>
                      <button
                        type="button"
                        onClick={() => handleGradeSwitch(11)}
                        className={`min-h-[36px] rounded-lg text-xs font-extrabold ${
                          activeGrade === 11
                            ? isLight
                              ? 'bg-white text-violet-700'
                              : 'bg-violet-400 text-[#040817]'
                            : isLight
                            ? 'text-slate-600'
                            : 'text-sky-300'
                        }`}
                      >
                        Toán 11
                      </button>
                    </div>
                    <input
                      type="text"
                      value={sidebarSearch}
                      onChange={(e) => setSidebarSearch(e.target.value)}
                      placeholder="Tìm tên bài học..."
                      className={`w-full min-h-[38px] px-3 py-1.5 rounded-xl border text-sm focus:outline-none ${
                        isLight
                          ? 'bg-white border-slate-300 text-slate-900'
                          : 'bg-[#0b1739] border-sky-800 text-white'
                      }`}
                    />
                  </div>

                  <div className="flex-1 overflow-y-auto p-3 space-y-4">
                    {filteredSidebarChapters.map((ch) => (
                      <div key={ch.id} className="space-y-1">
                        <div
                          className={`px-2 py-1 text-xs font-extrabold ${
                            isLight ? 'text-slate-500' : 'text-sky-400'
                          }`}
                        >
                          {ch.code} · {ch.title}
                        </div>
                        {ch.lessons.map((lesson) => {
                          const isActive = lesson.id === activeLesson?.id;
                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => openLessonTheory(lesson.id)}
                              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold ${
                                isActive
                                  ? isLight
                                    ? 'bg-sky-600 text-white font-bold'
                                    : 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50 font-bold'
                                  : isLight
                                  ? 'text-slate-700 hover:bg-slate-200'
                                  : 'text-slate-300 hover:bg-[#0b1739]'
                              }`}
                            >
                              {lesson.fullName}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
                <div
                  className="flex-1 bg-black/60"
                  onClick={() => setIsMobileSidebarOpen(false)}
                />
              </div>
            )}

            {/* Main Wide Reading Canvas */}
            <div
              ref={readerScrollRef}
              className={`flex-1 overflow-y-auto ${
                isLight ? 'bg-white text-slate-900' : 'bg-[#050d20] text-slate-100'
              }`}
            >
              {activeLesson && activeTheory ? (
                <article className="max-w-4xl mx-auto px-4 sm:px-9 lg:px-12 py-6 sm:py-9 space-y-8 sm:space-y-10">
                  {/* Lesson Hero Header */}
                  <div
                    className={`pb-6 sm:pb-8 border-b space-y-4 ${
                      isLight ? 'border-slate-200' : 'border-sky-900/70'
                    }`}
                  >
                    {/* Clean unboxed metadata */}
                    <div
                      className={`flex items-center gap-2 flex-wrap text-xs sm:text-sm font-semibold ${
                        isLight ? 'text-slate-500' : 'text-sky-300'
                      }`}
                    >
                      <span>Toán {activeGrade} Kết nối tri thức</span>
                      <span aria-hidden="true">·</span>
                      <span>Tập {activeTheory.volume}</span>
                      <span aria-hidden="true">·</span>
                      <span>Trang {activeTheory.pageNumber} SGK</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeTheory.sections.length} mục kiến thức</span>
                    </div>

                    <h1
                      className={`text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight leading-snug text-balance ${
                        isLight ? 'text-slate-950' : 'text-white'
                      }`}
                    >
                      <MathRenderer content={activeTheory.title} />
                    </h1>

                    {/* Direct Practice Exam Buttons right inside the Theory Reader */}
                    <div className="flex items-center gap-2.5 flex-wrap pt-1">
                      {activeLesson.practiceExams.map((ex, idx) => {
                        const isSelected = selectedExamId === ex.id;
                        return (
                          <button
                            key={ex.id}
                            type="button"
                            onClick={() => handleChooseExam(ex.id)}
                            className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-extrabold flex items-center gap-2 whitespace-nowrap transition-colors ${
                              isSelected
                                ? 'bg-emerald-500 text-white'
                                : isLight
                                ? 'bg-sky-600 hover:bg-sky-700 text-white'
                                : 'bg-cyan-400 hover:bg-cyan-300 text-[#040817]'
                            }`}
                          >
                            <FileCheck2 className="w-4 h-4 shrink-0" />
                            <span>
                              {isSelected ? `Đang làm Đề ôn ${idx + 1}` : `Làm Đề ôn ${idx + 1}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Section Jump Controls */}
                    {activeTheory.sections.length > 1 && (
                      <div className="pt-2 space-y-2">
                        <div
                          className={`text-xs font-bold ${
                            isLight ? 'text-slate-500' : 'text-sky-400'
                          }`}
                        >
                          Chuyển nhanh đến mục:
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          {activeTheory.sections.map((sec, sIdx) => (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() => scrollToSection(sIdx)}
                              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors text-left ${
                                isLight
                                  ? 'bg-slate-50 hover:bg-sky-50 border-slate-300 hover:border-sky-400 text-slate-800'
                                  : 'bg-[#0b1739] hover:bg-sky-900/70 border-sky-800 hover:border-cyan-400/60 text-sky-200 hover:text-white'
                              }`}
                            >
                              <MathRenderer content={sec.heading} />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Key Concepts Overview */}
                  {activeTheory.keyConcepts.length > 0 && (
                    <section
                      className={`p-5 sm:p-7 rounded-2xl border space-y-3.5 ${
                        isLight
                          ? 'bg-sky-50/70 border-sky-200'
                          : 'bg-[#0a1736] border-sky-800/80'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 font-extrabold text-base sm:text-lg ${
                          isLight ? 'text-sky-900' : 'text-cyan-300'
                        }`}
                      >
                        <ListChecks className="w-5 h-5 shrink-0" />
                        <span>Trọng tâm kiến thức cần nhớ</span>
                      </div>
                      <ul className="space-y-2.5">
                        {activeTheory.keyConcepts.map((kc, kIdx) => (
                          <li
                            key={kIdx}
                            className={`flex items-start gap-3 ${typo.body} ${
                              isLight
                                ? 'text-slate-800 [&_.katex]:text-slate-950'
                                : 'text-slate-100 [&_.katex]:text-cyan-200'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-5 h-5 shrink-0 mt-1 ${
                                isLight ? 'text-emerald-600' : 'text-emerald-400'
                              }`}
                            />
                            <div className="flex-1 min-w-0">
                              <MathRenderer content={kc} />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {/* Main Theory Sections */}
                  <div className="space-y-10 sm:space-y-12">
                    {activeTheory.sections.map((section, sIdx) => (
                      <section
                        key={sIdx}
                        id={`theory-section-${sIdx}`}
                        className={`space-y-6 scroll-mt-6 ${
                          sIdx > 0
                            ? isLight
                              ? 'pt-8 border-t border-slate-200'
                              : 'pt-8 border-t border-sky-900/70'
                            : ''
                        }`}
                      >
                        {/* Section Heading */}
                        <div className="space-y-2">
                          <h2
                            className={`${typo.heading} font-extrabold tracking-tight leading-snug ${
                              isLight ? 'text-sky-900 [&_.katex]:text-sky-950' : 'text-cyan-300 [&_.katex]:text-cyan-200'
                            }`}
                          >
                            <MathRenderer content={section.heading} />
                          </h2>
                          {section.summary && (
                            <div
                              className={`${typo.body} ${
                                isLight
                                  ? 'text-slate-600 [&_.katex]:text-slate-900'
                                  : 'text-sky-200/90 [&_.katex]:text-white'
                              }`}
                            >
                              <MathRenderer content={section.summary} />
                            </div>
                          )}
                        </div>

                        {/* Knowledge / Formula / Process Blocks */}
                        <div className="space-y-6">
                          {section.boxes.map((box, bIdx) => {
                            const kindLabel =
                              box.kind === 'process'
                                ? 'Quy trình giải toán'
                                : box.kind === 'formula'
                                ? 'Công thức trọng tâm'
                                : 'Kiến thức cốt lõi';

                            const kindAccent =
                              box.kind === 'process'
                                ? isLight
                                  ? 'text-emerald-700'
                                  : 'text-emerald-300'
                                : box.kind === 'formula'
                                ? isLight
                                  ? 'text-amber-700'
                                  : 'text-amber-300'
                                : isLight
                                ? 'text-sky-700'
                                : 'text-cyan-300';

                            return (
                              <div
                                key={bIdx}
                                className={`p-5 sm:p-7 rounded-2xl border space-y-4 ${
                                  isLight
                                    ? 'bg-slate-50/70 border-slate-200'
                                    : 'bg-[#091532] border-sky-800/80'
                                }`}
                              >
                                <div className="space-y-1">
                                  <div className={`text-xs sm:text-sm font-extrabold ${kindAccent}`}>
                                    {kindLabel}
                                  </div>
                                  <h3
                                    className={`${typo.boxTitle} font-extrabold leading-snug ${
                                      isLight
                                        ? 'text-slate-950 [&_.katex]:text-slate-950'
                                        : 'text-white [&_.katex]:text-amber-200'
                                    }`}
                                  >
                                    <MathRenderer content={box.title} />
                                  </h3>
                                </div>

                                {box.content && (
                                  <div
                                    className={`${typo.body} font-times ${
                                      isLight
                                        ? 'text-slate-800 [&_.katex]:text-slate-950'
                                        : 'text-slate-100 [&_.katex]:text-cyan-100'
                                    }`}
                                  >
                                    <MathRenderer content={box.content} />
                                  </div>
                                )}

                                {box.formula && (
                                  <div
                                    className={`px-4 py-5 sm:px-7 sm:py-6 rounded-xl border overflow-x-auto ${
                                      isLight
                                        ? 'bg-white border-sky-200 text-slate-950 [&_.katex]:text-slate-950'
                                        : 'bg-[#040b1d] border-cyan-500/40 text-white [&_.katex]:text-cyan-100'
                                    } ${typo.formula}`}
                                  >
                                    <MathRenderer content={box.formula} />
                                  </div>
                                )}

                                {box.note && (
                                  <div
                                    className={`${typo.callout} italic ${
                                      isLight
                                        ? 'text-slate-600 [&_.katex]:text-slate-900'
                                        : 'text-sky-200 [&_.katex]:text-amber-200'
                                    }`}
                                  >
                                    <MathRenderer content={box.note} />
                                  </div>
                                )}

                                {box.figures && box.figures.length > 0 && (
                                  <div className="space-y-4 pt-1">
                                    {box.figures.map((fig, fIdx) => (
                                      <TheoryFigureCard
                                        key={fIdx}
                                        figure={fig}
                                        onZoom={openZoomFigure}
                                        typo={typo}
                                        isLight={isLight}
                                      />
                                    ))}
                                  </div>
                                )}

                                {box.callouts && box.callouts.length > 0 && (
                                  <div className="space-y-3 pt-1">
                                    {box.callouts.map((c, cIdx) => (
                                      <TheoryCalloutCard
                                        key={cIdx}
                                        callout={c}
                                        typo={typo}
                                        isLight={isLight}
                                      />
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Section-level Figures */}
                        {section.figures && section.figures.length > 0 && (
                          <div className="space-y-4">
                            {section.figures.map((fig, fIdx) => (
                              <TheoryFigureCard
                                key={fIdx}
                                figure={fig}
                                onZoom={openZoomFigure}
                                typo={typo}
                                isLight={isLight}
                              />
                            ))}
                          </div>
                        )}

                        {/* Section-level Callouts */}
                        {section.callouts && section.callouts.length > 0 && (
                          <div className="space-y-3">
                            {section.callouts.map((c, cIdx) => (
                              <TheoryCalloutCard
                                key={cIdx}
                                callout={c}
                                typo={typo}
                                isLight={isLight}
                              />
                            ))}
                          </div>
                        )}

                        {/* Section Remarks */}
                        {section.remarks && section.remarks.length > 0 && (
                          <div
                            className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${
                              isLight
                                ? 'bg-amber-50 border-amber-300 text-slate-900'
                                : 'bg-amber-950/30 border-amber-500/40 text-amber-100'
                            }`}
                          >
                            <div
                              className={`font-extrabold text-sm sm:text-base ${
                                isLight ? 'text-amber-800' : 'text-amber-300'
                              }`}
                            >
                              Lưu ý bổ sung
                            </div>
                            <ul className="space-y-2">
                              {section.remarks.map((r, rIdx) => (
                                <li key={rIdx} className={`flex items-start gap-2.5 ${typo.callout}`}>
                                  <span className={isLight ? 'text-amber-600 font-bold' : 'text-amber-400 font-bold'}>
                                    •
                                  </span>
                                  <div className="flex-1 min-w-0">
                                    <MathRenderer content={r} />
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </section>
                    ))}
                  </div>

                  {/* Bottom Practice CTA & Prev/Next Lesson Navigation */}
                  <div
                    className={`pt-8 border-t space-y-5 ${
                      isLight ? 'border-slate-200' : 'border-sky-900/70'
                    }`}
                  >
                    <div
                      className={`p-5 sm:p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        isLight
                          ? 'bg-emerald-50 border-emerald-200'
                          : 'bg-emerald-950/30 border-emerald-500/40'
                      }`}
                    >
                      <div className="space-y-1">
                        <div
                          className={`text-base sm:text-lg font-extrabold ${
                            isLight ? 'text-emerald-900' : 'text-emerald-300'
                          }`}
                        >
                          Đã nắm vững lý thuyết {activeLesson.code}?
                        </div>
                        <p
                          className={`text-sm ${
                            isLight ? 'text-emerald-800/90' : 'text-slate-300'
                          }`}
                        >
                          Thực hành ngay 2 đề ôn bám sát bài học để củng cố công thức.
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 flex-wrap shrink-0">
                        {activeLesson.practiceExams.map((ex, idx) => (
                          <button
                            key={ex.id}
                            type="button"
                            onClick={() => handleChooseExam(ex.id)}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-sm flex items-center gap-2 whitespace-nowrap transition-colors"
                          >
                            <FileCheck2 className="w-4 h-4 shrink-0" />
                            <span>Làm Đề ôn {idx + 1}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Prev / Next Lesson Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
                      {prevLesson ? (
                        <button
                          type="button"
                          onClick={() => openLessonTheory(prevLesson.id)}
                          className={`min-h-[56px] p-4 rounded-2xl border text-left flex items-center gap-3 transition-colors ${
                            isLight
                              ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                              : 'bg-[#091532] hover:bg-[#0d1f47] border-sky-800/80 text-white'
                          }`}
                        >
                          <ChevronLeft className="w-5 h-5 shrink-0 text-cyan-500" />
                          <div className="min-w-0">
                            <div
                              className={`text-xs font-semibold ${
                                isLight ? 'text-slate-500' : 'text-sky-400'
                              }`}
                            >
                              Bài trước
                            </div>
                            <div className="text-sm sm:text-base font-bold truncate">
                              {prevLesson.fullName}
                            </div>
                          </div>
                        </button>
                      ) : (
                        <div />
                      )}

                      {nextLesson && (
                        <button
                          type="button"
                          onClick={() => openLessonTheory(nextLesson.id)}
                          className={`min-h-[56px] p-4 rounded-2xl border text-right flex items-center justify-end gap-3 transition-colors ${
                            isLight
                              ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                              : 'bg-[#091532] hover:bg-[#0d1f47] border-sky-800/80 text-white'
                          }`}
                        >
                          <div className="min-w-0">
                            <div
                              className={`text-xs font-semibold ${
                                isLight ? 'text-slate-500' : 'text-sky-400'
                              }`}
                            >
                              Bài tiếp theo
                            </div>
                            <div className="text-sm sm:text-base font-bold truncate">
                              {nextLesson.fullName}
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 shrink-0 text-cyan-500" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ) : (
                <div className="p-10 text-center text-slate-400">
                  Vui lòng chọn một bài học ở danh sách bên trái để xem lý thuyết chi tiết.
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ---------- MODE B: LESSON & EXAM CATALOG BROWSER ---------- */
          <>
            {/* Compact Filter Bar: Grade Switcher + Search + Chapters */}
            <div className="px-4 sm:px-6 py-3 bg-[#091530] border-b border-sky-900/80 space-y-3 shrink-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleGradeSwitch(12)}
                    className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap ${
                      activeGrade === 12
                        ? 'bg-emerald-400 text-[#040817]'
                        : 'bg-[#0b1739] text-emerald-200 border border-emerald-500/40 hover:bg-emerald-500/15'
                    }`}
                  >
                    Toán 12 (26 bài · 52 đề)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGradeSwitch(11)}
                    className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap ${
                      activeGrade === 11
                        ? 'bg-violet-400 text-[#040817]'
                        : 'bg-[#0b1739] text-violet-200 border border-violet-500/40 hover:bg-violet-500/15'
                    }`}
                  >
                    Toán 11 (43 bài · 86 đề)
                  </button>
                </div>

                <div className="relative sm:w-80">
                  <Search className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tên bài học hoặc chương..."
                    className="w-full min-h-[40px] pl-10 pr-3.5 py-2 rounded-xl bg-[#0b1739] border border-sky-800 text-sm text-white placeholder-sky-400/60 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Chapter Filter Strip */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                <button
                  type="button"
                  onClick={() => setActiveChapterId('all')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                    activeChapterId === 'all'
                      ? 'bg-cyan-400 text-[#040817]'
                      : 'bg-[#0b1739] text-sky-300 border border-sky-800 hover:text-white'
                  }`}
                >
                  Tất cả ({totalLessonCount} bài)
                </button>
                {currentChapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChapterId(ch.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                      activeChapterId === ch.id
                        ? 'bg-cyan-400 text-[#040817]'
                        : 'bg-[#0b1739] text-sky-300 border border-sky-800 hover:text-white'
                    }`}
                  >
                    {ch.code} ({ch.lessons.length})
                  </button>
                ))}
              </div>
            </div>

            {/* Chapters & 2-Column Lesson Cards */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-7">
              {filteredCatalogChapters.length === 0 ? (
                <div className="py-12 text-center text-sky-300 text-base">
                  Không tìm thấy bài học nào phù hợp với từ khóa &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                filteredCatalogChapters.map((chapter) => (
                  <section key={chapter.id} className="space-y-3.5">
                    <div className="flex items-baseline justify-between gap-3 border-b border-sky-900/70 pb-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-cyan-300">
                        {chapter.code}. {chapter.title}
                      </h3>
                      <span className="text-xs sm:text-sm text-sky-400 shrink-0 tabular-nums">
                        {chapter.lessons.length} bài học
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {chapter.lessons.map((lesson) => {
                        const theory = getTheoryByLessonId(lesson.id);
                        const hasSelectedExam = lesson.practiceExams.some(
                          (ex) => ex.id === selectedExamId
                        );

                        return (
                          <div
                            key={lesson.id}
                            className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors ${
                              hasSelectedExam
                                ? 'bg-[#0c1d45] border-cyan-400/70'
                                : 'bg-[#0a1634] border-sky-800/75 hover:border-sky-700'
                            }`}
                          >
                            <div className="space-y-1.5">
                              {theory && (
                                <div className="text-xs text-sky-400 font-medium">
                                  Tập {theory.volume} · Trang {theory.pageNumber} SGK ·{' '}
                                  {theory.sections.length} mục lý thuyết
                                </div>
                              )}
                              <h4 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                                {lesson.fullName}
                              </h4>
                            </div>

                            <div className="flex items-center gap-2 flex-wrap">
                              <button
                                type="button"
                                onClick={() => openLessonTheory(lesson.id)}
                                className="min-h-[42px] px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#040817] text-xs sm:text-sm font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-colors"
                              >
                                <BookmarkCheck className="w-4 h-4 shrink-0" />
                                <span>Xem Lý thuyết</span>
                              </button>

                              {lesson.practiceExams.map((ex, idx) => {
                                const isSelected = selectedExamId === ex.id;
                                return (
                                  <button
                                    key={ex.id}
                                    type="button"
                                    onClick={() => handleChooseExam(ex.id)}
                                    className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                                      isSelected
                                        ? 'bg-emerald-500 text-white'
                                        : 'bg-[#0f214c] hover:bg-sky-800/80 text-sky-100 border border-sky-700/80'
                                    }`}
                                  >
                                    <FileCheck2 className="w-4 h-4 shrink-0" />
                                    <span>Đề ôn {idx + 1}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))
              )}
            </div>
          </>
        )}
      </div>

      {/* ======================== FULLSCREEN FIGURE LIGHTBOX WITH ZOOM CONTROLS ======================== */}
      {zoomedFigure && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-5 bg-black/92 backdrop-blur-md animate-fadeIn"
          onClick={() => {
            setZoomedFigure(null);
            setZoomScale(1);
          }}
        >
          <div
            className="w-full max-w-6xl max-h-[95dvh] bg-[#071126] border border-cyan-500/50 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-5 py-3 bg-[#091530] border-b border-sky-900 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <ImageIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                <span className="text-sm sm:text-base font-extrabold text-white leading-snug [&_.katex]:text-cyan-100">
                  <MathRenderer content={zoomedFigure.caption} />
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.max(0.75, +(s - 0.25).toFixed(2)))}
                  className="min-w-[38px] min-h-[38px] rounded-xl bg-[#0b1739] hover:bg-sky-900 text-sky-200 border border-sky-800 flex items-center justify-center"
                  title="Thu nhỏ hình"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="min-w-[54px] text-center font-mono text-xs sm:text-sm font-bold text-cyan-300 tabular-nums">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.min(2.5, +(s + 0.25).toFixed(2)))}
                  className="min-w-[38px] min-h-[38px] rounded-xl bg-[#0b1739] hover:bg-sky-900 text-sky-200 border border-sky-800 flex items-center justify-center"
                  title="Phóng to hình"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale(1)}
                  className="min-w-[38px] min-h-[38px] rounded-xl bg-[#0b1739] hover:bg-sky-900 text-sky-200 border border-sky-800 flex items-center justify-center"
                  title="Về kích thước gốc 100%"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomedFigure(null);
                    setZoomScale(1);
                  }}
                  className="min-w-[38px] min-h-[38px] rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 border border-rose-500/40 flex items-center justify-center ml-1"
                  title="Đóng cửa sổ phóng to"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="bg-white p-4 sm:p-8 flex-1 overflow-auto flex items-center justify-center">
              <img
                src={zoomedFigure.src}
                alt={zoomedFigure.caption.replace(/\$/g, '')}
                referrerPolicy="no-referrer"
                style={{ transform: `scale(${zoomScale})`, transformOrigin: 'center center' }}
                className="max-h-[75dvh] w-auto object-contain transition-transform duration-150"
              />
            </div>

            {zoomedFigure.source && (
              <div className="px-4 sm:px-5 py-2.5 bg-[#091530] border-t border-sky-900 text-xs sm:text-sm text-sky-300 text-center">
                Nguồn: {zoomedFigure.source}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
