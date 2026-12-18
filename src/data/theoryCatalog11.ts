import type { ChapterTheoryGroup, LessonTheory, TheoryFigure } from './theoryCatalog';
import { THEORY_CATALOG_11_VOL1 } from './theoryCatalog11Vol1';
import { THEORY_CATALOG_11_VOL2 } from './theoryCatalog11Vol2';

interface Lesson11FigureEntry extends TheoryFigure {
  sectionIndex?: number;
}

const LESSON_11_FIGURES_MAP: Record<string, Lesson11FigureEntry[]> = {
  'g11-bai-1': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b1_goc_lg.png',
      caption:
        'Hình 1.3 — Góc lượng giác $(Ou, Ov)$: quy ước chiều dương ngược chiều kim đồng hồ và chiều âm cùng chiều kim đồng hồ.',
      source: 'SGK Toán 11 Tập 1 trang 6',
    },
    {
      sectionIndex: 1,
      src: '/assets/sgk11-figures/g11_b1_duong_tron_lg.png',
      caption:
        'Hình 1.7 — Đường tròn lượng giác tâm $O$ bán kính $R = 1$, điểm gốc $A(1; 0)$ và điểm $M$ biểu diễn góc lượng giác có số đo $\\alpha$.',
      source: 'SGK Toán 11 Tập 1 trang 10',
    },
    {
      sectionIndex: 1,
      src: '/assets/sgk11-figures/g11_b1_gtlg.png',
      caption:
        'Hình 1.9a & Hình 1.9b — Giá trị lượng giác $\\cos\\alpha = x_M$, $\\sin\\alpha = y_M$ của góc lượng giác $\\alpha$ trên đường tròn lượng giác.',
      source: 'SGK Toán 11 Tập 1 trang 11',
    },
  ],
  'g11-bai-3': [
    {
      sectionIndex: 1,
      src: '/assets/sgk11-figures/g11_b3_dothi_sin.png',
      caption: 'Hình 1.14 — Đồ thị của hàm số $y = \\sin x$ trên $\\mathbb{R}$ (chu kì $T = 2\\pi$).',
      source: 'SGK Toán 11 Tập 1 trang 25',
    },
    {
      sectionIndex: 1,
      src: '/assets/sgk11-figures/g11_b3_dothi_cos.png',
      caption: 'Hình 1.15 — Đồ thị của hàm số $y = \\cos x$ trên $\\mathbb{R}$ (chu kì $T = 2\\pi$).',
      source: 'SGK Toán 11 Tập 1 trang 27',
    },
    {
      sectionIndex: 1,
      src: '/assets/sgk11-figures/g11_b3_dothi_tan.png',
      caption: 'Hình 1.16 — Đồ thị của hàm số $y = \\tan x$ (chu kì $T = \\pi$).',
      source: 'SGK Toán 11 Tập 1 trang 28',
    },
    {
      sectionIndex: 1,
      src: '/assets/sgk11-figures/g11_b3_dothi_cot.png',
      caption: 'Hình 1.17 — Đồ thị của hàm số $y = \\cot x$ (chu kì $T = \\pi$).',
      source: 'SGK Toán 11 Tập 1 trang 29',
    },
  ],
  'g11-bai-10': [
    {
      sectionIndex: 1,
      src: '/assets/sgk11-figures/g11_b10_hinh_chop.png',
      caption: 'Hình 4.11 — Hình chóp tứ giác $S.ABCD$ với đỉnh $S$, mặt đáy $ABCD$ và các mặt bên.',
      source: 'SGK Toán 11 Tập 1 trang 76',
    },
    {
      sectionIndex: 1,
      src: '/assets/sgk11-figures/g11_b10_tu_dien.png',
      caption:
        'Hình 4.12 — Hình tứ diện $ABCD$ và cách xác định giao điểm của đường thẳng với mặt phẳng.',
      source: 'SGK Toán 11 Tập 1 trang 76',
    },
  ],
  'g11-bai-11': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b11_hai_dt_ss.png',
      caption:
        'Hình 4.16 — Hai hình bình hành $ABCD$ và $ABEF$ không đồng phẳng minh họa các cặp đường thẳng song song và chéo nhau.',
      source: 'SGK Toán 11 Tập 1 trang 79',
    },
  ],
  'g11-bai-12': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b12_dt_song_song_mp.png',
      caption:
        'Hình 4.36 & Hình 4.37 — Điều kiện đường thẳng $a$ song song với mặt phẳng $(P)$ và định lí giao tuyến.',
      source: 'SGK Toán 11 Tập 1 trang 85',
    },
  ],
  'g11-bai-13': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b13_hai_mp_ss.png',
      caption:
        'Hình 4.41 — Điều kiện hai mặt phẳng $(\\alpha)$ và $(\\beta)$ song song qua hai đường thẳng cắt nhau $a, b$.',
      source: 'SGK Toán 11 Tập 1 trang 89',
    },
    {
      sectionIndex: 1,
      src: '/assets/sgk11-figures/g11_b13_lang_tru.png',
      caption:
        "Hình 4.50 — Hình lăng trụ $A_1A_2\\dots A_n.A'_1A'_2\\dots A'_n$ có hai mặt đáy song song và các cạnh bên song song, bằng nhau.",
      source: 'SGK Toán 11 Tập 1 trang 92',
    },
  ],
  'g11-bai-14': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b14_phep_chieu_ss.png',
      caption:
        'Hình 4.56 — Phép chiếu song song lên mặt phẳng $(\\alpha)$ theo phương chiếu $\\Delta$ (hình chiếu điểm $M$ là $M\'$).',
      source: 'SGK Toán 11 Tập 1 trang 95',
    },
  ],
  'g11-bai-17': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b17_lien_tuc.png',
      caption:
        'Hình 5.7 — Minh họa đồ thị hàm số liên tục $y = f(x)$ (đường liền nét) và hàm số gián đoạn $y = g(x)$ tại $x = \\dfrac{1}{2}$.',
      source: 'SGK Toán 11 Tập 1 trang 120',
    },
  ],
  'g11-bai-20': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b20_dothi_ham_mu.png',
      caption:
        'Hình 6.1 — Dạng đồ thị hàm số mũ $y = a^x$ trong hai trường hợp $a > 1$ (đồng biến) và $0 < a < 1$ (nghịch biến).',
      source: 'SGK Toán 11 Tập 2 trang 17',
    },
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b20_dothi_logarit.png',
      caption:
        'Hình 6.3 — Dạng đồ thị hàm số lôgarit $y = \\log_a x$ trong hai trường hợp $a > 1$ và $0 < a < 1$.',
      source: 'SGK Toán 11 Tập 2 trang 18',
    },
  ],
  'g11-bai-22': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b22_hai_dt_vg.png',
      caption:
        'Hình 7.2 — Cách xác định góc giữa hai đường thẳng chéo nhau $m$ và $n$ trong không gian qua hai đường thẳng cắt nhau $a, b$.',
      source: 'SGK Toán 11 Tập 2 trang 28',
    },
  ],
  'g11-bai-23': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b23_dt_vuong_goc_mp.png',
      caption:
        'Hình 7.12 — Đường thẳng $\\Delta$ vuông góc với hai đường thẳng cắt nhau $a$ và $b$ nằm trong mặt phẳng $(P)$ thì $\\Delta \\perp (P)$.',
      source: 'SGK Toán 11 Tập 2 trang 32',
    },
  ],
  'g11-bai-24': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b24_ba_duong_vg.png',
      caption:
        "Hình 7.34 — Phép chiếu vuông góc và Định lí ba đường vuông góc: $b \\perp a \\Leftrightarrow b \\perp a'$ với $b \\subset (P)$.",
      source: 'SGK Toán 11 Tập 2 trang 39',
    },
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b24_goc_dt_mp.png',
      caption:
        "Hình 7.38 — Góc giữa đường thẳng $a$ và mặt phẳng $(P)$ là góc giữa $a$ và hình chiếu vuông góc $a'$ của nó trên $(P)$.",
      source: 'SGK Toán 11 Tập 2 trang 41',
    },
  ],
  'g11-bai-25': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b25_goc_hai_mp.png',
      caption:
        'Hình 7.44 — Góc giữa hai mặt phẳng $(P)$ và $(Q)$ là góc giữa hai đường thẳng $a, b$ lần lượt vuông góc với $(P), (Q)$.',
      source: 'SGK Toán 11 Tập 2 trang 44',
    },
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b25_nhi_dien.png',
      caption:
        'Hình 7.53 — Góc phẳng nhị diện $\\widehat{xOy}$ của góc nhị diện $[P, a, Q]$ (với $Ox \\perp a, Oy \\perp a$).',
      source: 'SGK Toán 11 Tập 2 trang 47',
    },
    {
      sectionIndex: 1,
      src: '/assets/sgk11-figures/g11_b25_chop_deu_chop_cut.png',
      caption:
        'Hình 7.69 & Hình 7.70 — Hình chóp đều $S.A_1A_2\\dots A_n$ và hình chóp cụt đều $A_1A_2\\dots A_n.B_1B_2\\dots B_n$.',
      source: 'SGK Toán 11 Tập 2 trang 52',
    },
  ],
  'g11-bai-26': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b26_khoang_cach.png',
      caption:
        'Hình 7.78 — Khoảng cách giữa đường thẳng $a$ song song với mặt phẳng $(P)$: $d(a, (P)) = MA = NB$.',
      source: 'SGK Toán 11 Tập 2 trang 55',
    },
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b26_kc_cheo_nhau.png',
      caption:
        'Hình 7.84 — Đường vuông góc chung $\\Delta$ và khoảng cách $MN = d(a, b)$ giữa hai đường thẳng chéo nhau $a$ và $b$.',
      source: 'SGK Toán 11 Tập 2 trang 57',
    },
  ],
  'g11-bai-27': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b27_the_tich.png',
      caption:
        "Hình 7.93 — Công thức thể tích khối chóp $V = \\dfrac{1}{3}Sh$, khối chóp cụt đều $V = \\dfrac{1}{3}(S + S' + \\sqrt{SS'})h$ và khối lăng trụ $V = Sh$.",
      source: 'SGK Toán 11 Tập 2 trang 61',
    },
  ],
  'g11-bai-28': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b28_so_do_venn.png',
      caption:
        'Hình 8.1 & Hình 8.2 — Sơ đồ Venn biểu diễn biến cố hợp $A \\cup B$ và biến cố giao $A \\cap B$ trong không gian mẫu $\\Omega$.',
      source: 'SGK Toán 11 Tập 2 trang 67–68',
    },
  ],
  'g11-bai-31': [
    {
      sectionIndex: 0,
      src: '/assets/sgk11-figures/g11_b31_tiep_tuyen.png',
      caption:
        'Hình 9.3 — Ý nghĩa hình học của đạo hàm: cát tuyến $PQ$ dần tới tiếp tuyến $t$ của đồ thị $(C)$ tại điểm $P(x_0; f(x_0))$.',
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
        sections: lesson.sections.map((sec, idx) => {
          const matched = figs
            .filter((f) => {
              const targetIdx = Math.min(f.sectionIndex ?? 0, lesson.sections.length - 1);
              return targetIdx === idx;
            })
            .map(({ sectionIndex: _ignored, ...rest }) => rest);
          return matched.length > 0
            ? {
                ...sec,
                figures: [...(sec.figures || []), ...matched],
              }
            : sec;
        }),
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

