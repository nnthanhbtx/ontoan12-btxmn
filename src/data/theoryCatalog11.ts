import type { ChapterTheoryGroup, LessonTheory, TheoryFigure } from './theoryCatalog';
import { THEORY_CATALOG_11_VOL1 } from './theoryCatalog11Vol1';
import { THEORY_CATALOG_11_VOL2 } from './theoryCatalog11Vol2';

const LESSON_11_FIGURES_MAP: Record<string, TheoryFigure[]> = {
  'g11-bai-1': [
    {
      src: '/assets/sgk11-figures/g11_b1_duong_tron_lg.png',
      caption:
        'Hình 1.7 & Hình 1.8 — Điểm trên đường tròn lượng giác biểu diễn góc lượng giác có số đo α.',
      source: 'SGK Toán 11 Tập 1 trang 9',
    },
  ],
  'g11-bai-3': [
    {
      src: '/assets/sgk11-figures/g11_b3_dothi_sin.png',
      caption: 'Hình 1.14 — Đồ thị của hàm số y = sin x trên ℝ.',
      source: 'SGK Toán 11 Tập 1 trang 26',
    },
    {
      src: '/assets/sgk11-figures/g11_b3_dothi_cos.png',
      caption: 'Hình 1.15 — Đồ thị của hàm số y = cos x trên ℝ.',
      source: 'SGK Toán 11 Tập 1 trang 27',
    },
    {
      src: '/assets/sgk11-figures/g11_b3_dothi_tan.png',
      caption: 'Hình 1.16 — Đồ thị của hàm số y = tan x.',
      source: 'SGK Toán 11 Tập 1 trang 28',
    },
    {
      src: '/assets/sgk11-figures/g11_b3_dothi_cot.png',
      caption: 'Hình 1.17 — Đồ thị của hàm số y = cot x.',
      source: 'SGK Toán 11 Tập 1 trang 29',
    },
  ],
  'g11-bai-10': [
    {
      src: '/assets/sgk11-figures/g11_b10_hinh_chop.png',
      caption: 'Hình 4.10 — Hình chóp S.A₁A₂...Aₙ với đỉnh S, mặt đáy và các mặt bên.',
      source: 'SGK Toán 11 Tập 1 trang 75',
    },
    {
      src: '/assets/sgk11-figures/g11_b10_tu_dien.png',
      caption: 'Hình 4.11 & Hình 4.12 — Hình chóp tứ giác S.ABCD và hình tứ diện ABCD.',
      source: 'SGK Toán 11 Tập 1 trang 76',
    },
  ],
  'g11-bai-12': [
    {
      src: '/assets/sgk11-figures/g11_b12_dt_song_song_mp.png',
      caption:
        'Hình 4.36 & Hình 4.37 — Vị trí tương đối của đường thẳng và mặt phẳng; điều kiện đường thẳng song song với mặt phẳng.',
      source: 'SGK Toán 11 Tập 1 trang 85',
    },
  ],
  'g11-bai-13': [
    {
      src: '/assets/sgk11-figures/g11_b13_lang_tru.png',
      caption:
        "Hình 4.50 — Hình lăng trụ A₁A₂...Aₙ.A'₁A'₂...A'ₙ với hai mặt đáy song song và các cạnh bên song song, bằng nhau.",
      source: 'SGK Toán 11 Tập 1 trang 92',
    },
  ],
  'g11-bai-14': [
    {
      src: '/assets/sgk11-figures/g11_b14_phep_chieu_ss.png',
      caption: 'Hình 4.56 — Phép chiếu song song lên mặt phẳng (α) theo phương chiếu l.',
      source: 'SGK Toán 11 Tập 1 trang 95',
    },
  ],
  'g11-bai-20': [
    {
      src: '/assets/sgk11-figures/g11_b20_dothi_ham_mu.png',
      caption: 'Hình 6.1 — Đồ thị hàm số mũ y = aˣ trong hai trường hợp a > 1 và 0 < a < 1.',
      source: 'SGK Toán 11 Tập 2 trang 17',
    },
    {
      src: '/assets/sgk11-figures/g11_b20_dothi_logarit.png',
      caption:
        'Hình 6.3 — Đồ thị hàm số lôgarit y = logₐ x trong hai trường hợp a > 1 và 0 < a < 1.',
      source: 'SGK Toán 11 Tập 2 trang 18',
    },
  ],
  'g11-bai-23': [
    {
      src: '/assets/sgk11-figures/g11_b23_dt_vuong_goc_mp.png',
      caption:
        'Hình 7.12 — Đường thẳng d vuông góc với hai đường thẳng cắt nhau a và b thuộc mặt phẳng (P).',
      source: 'SGK Toán 11 Tập 2 trang 32',
    },
  ],
  'g11-bai-24': [
    {
      src: '/assets/sgk11-figures/g11_b24_ba_duong_vg.png',
      caption: 'Hình 7.33 — Phép chiếu vuông góc và Định lí ba đường vuông góc trên mặt phẳng (P).',
      source: 'SGK Toán 11 Tập 2 trang 38',
    },
    {
      src: '/assets/sgk11-figures/g11_b24_goc_dt_mp.png',
      caption:
        "Hình 7.37 — Góc giữa đường thẳng d và mặt phẳng (P) là góc giữa d và hình chiếu vuông góc d' của nó trên (P).",
      source: 'SGK Toán 11 Tập 2 trang 40',
    },
  ],
  'g11-bai-25': [
    {
      src: '/assets/sgk11-figures/g11_b25_goc_hai_mp.png',
      caption: 'Hình 7.42 — Góc giữa hai mặt phẳng và góc phẳng nhị diện.',
      source: 'SGK Toán 11 Tập 2 trang 44',
    },
    {
      src: '/assets/sgk11-figures/g11_b25_chop_deu_chop_cut.png',
      caption: 'Hình 7.62 & Hình 7.63 — Hình chóp đều và hình chóp cụt đều.',
      source: 'SGK Toán 11 Tập 2 trang 50',
    },
  ],
  'g11-bai-26': [
    {
      src: '/assets/sgk11-figures/g11_b26_khoang_cach.png',
      caption:
        'Hình 7.78 — Khoảng cách từ một điểm đến mặt phẳng, giữa đường thẳng và mặt phẳng song song, giữa hai mặt phẳng song song.',
      source: 'SGK Toán 11 Tập 2 trang 55',
    },
  ],
  'g11-bai-27': [
    {
      src: '/assets/sgk11-figures/g11_b27_the_tich.png',
      caption:
        'Hình 7.93 — Công thức thể tích khối chóp, khối chóp cụt đều và khối lăng trụ.',
      source: 'SGK Toán 11 Tập 2 trang 61',
    },
  ],
  'g11-bai-28': [
    {
      src: '/assets/sgk11-figures/g11_b28_so_do_venn.png',
      caption:
        'Hình 8.1 — Sơ đồ Venn biểu diễn biến cố hợp A ∪ B và biến cố giao A ∩ B.',
      source: 'SGK Toán 11 Tập 2 trang 67',
    },
  ],
  'g11-bai-31': [
    {
      src: '/assets/sgk11-figures/g11_b31_tiep_tuyen.png',
      caption:
        'Hình 9.3 — Ý nghĩa hình học của đạo hàm: hệ số góc tiếp tuyến M₀T của đồ thị hàm số y = f(x) tại điểm M₀(x₀; f(x₀)).',
      source: 'SGK Toán 11 Tập 2 trang 84',
    },
  ],
};

function attachFiguresToCatalog(chapters: ChapterTheoryGroup[]): ChapterTheoryGroup[] {
  return chapters.map((ch) => ({
    ...ch,
    lessons: ch.lessons.map((lesson) => {
      const figs = LESSON_11_FIGURES_MAP[lesson.lessonId];
      if (!figs || figs.length === 0 || lesson.sections.length === 0) {
        return lesson;
      }
      return {
        ...lesson,
        sections: lesson.sections.map((sec, idx) =>
          idx === 0
            ? {
                ...sec,
                figures: [...(sec.figures || []), ...figs],
              }
            : sec
        ),
      };
    }),
  }));
}

export const THEORY_CATALOG_11: ChapterTheoryGroup[] = attachFiguresToCatalog([
  ...THEORY_CATALOG_11_VOL1,
  ...THEORY_CATALOG_11_VOL2,
]);

export const ALL_THEORY_LESSONS_11: LessonTheory[] = THEORY_CATALOG_11.flatMap((c) => c.lessons);

const REVIEW_CHAPTER_11_PAGES: Record<number, number> = {
  1: 40,
  2: 56,
  3: 68,
  4: 100,
  5: 123,
  6: 25,
  7: 64,
  8: 79,
  9: 103,
};

export function getTheory11ByLessonId(lessonId: string): LessonTheory | undefined {
  const direct = ALL_THEORY_LESSONS_11.find((l) => l.lessonId === lessonId);
  if (direct) return direct;

  const chMatch = lessonId.match(/^g11-ontap-chuong-(\d+)$/);
  if (chMatch) {
    const chNum = parseInt(chMatch[1], 10);
    const chapter = THEORY_CATALOG_11.find((c) => c.chapterId === `g11-chuong-${chNum}`);
    if (chapter) {
      return {
        lessonId,
        lessonNumber: chNum,
        title: `Tổng hợp Lý thuyết & Công thức — ${chapter.chapterTitle}`,
        chapterId: chapter.chapterId,
        chapterTitle: chapter.chapterTitle,
        volume: chapter.volume,
        pageNumber: REVIEW_CHAPTER_11_PAGES[chNum] || chapter.lessons[0]?.pageNumber || 1,
        keyConcepts: chapter.lessons.flatMap((l) => l.keyConcepts),
        examIds: [`g11_oc${chNum}_d1`, `g11_oc${chNum}_d2`],
        sections: chapter.lessons.flatMap((l) =>
          l.sections.map((s) => ({
            ...s,
            heading: `[${l.title.split('.')[0]}] ${s.heading}`,
          }))
        ),
      };
    }
  }

  if (lessonId === 'g11-ontap-cuoi-nam') {
    return {
      lessonId,
      lessonNumber: 34,
      title: 'Tổng hợp Lý thuyết & Công thức Trọng tâm Toán 11 (Cả năm — Tập 1 & Tập 2)',
      chapterId: 'g11-ontap-cuoi-nam',
      chapterTitle: 'ÔN TẬP CUỐI NĂM TOÁN 11 (TẬP 1 & TẬP 2)',
      volume: 2,
      pageNumber: 105,
      keyConcepts: ALL_THEORY_LESSONS_11.map((l) => l.title),
      examIds: ['g11-ontap-cn-de-1', 'g11-ontap-cn-de-2'],
      sections: ALL_THEORY_LESSONS_11.map((l) => ({
        heading: l.title,
        summary: l.chapterTitle,
        boxes: l.sections.flatMap((s) => s.boxes),
        callouts: l.sections.flatMap((s) => s.callouts || []),
        remarks: l.sections.flatMap((s) => s.remarks || []),
        figures: l.sections.flatMap((s) => s.figures || []),
      })),
    };
  }

  return undefined;
}

