import {
  ExamSet,
  MultipleChoiceQuestion,
  TrueFalseQuestion,
  ShortAnswerQuestion,
  StepOrderingQuestion,
} from '../../types/exam';
import { LessonInfo } from './types';

export function makeMC(
  examPrefix: string,
  number: number,
  topic: string,
  prompt: string,
  options: [string, string, string, string],
  correctAnswer: 'A' | 'B' | 'C' | 'D',
  explanation: string,
  pedagogicalTip: string,
  tikzType?: string
): MultipleChoiceQuestion {
  return {
    id: `${examPrefix}-p1-q${number}`,
    part: 'part1',
    number,
    topic,
    prompt,
    options: [
      { key: 'A', content: options[0] },
      { key: 'B', content: options[1] },
      { key: 'C', content: options[2] },
      { key: 'D', content: options[3] },
    ],
    correctAnswer,
    explanation,
    pedagogicalTip,
    points: 0.25,
    ...(tikzType ? { tikzType } : {}),
  };
}

export function makeTF(
  examPrefix: string,
  number: number,
  topic: string,
  prompt: string,
  statements: [
    { text: string; isCorrect: boolean; exp: string },
    { text: string; isCorrect: boolean; exp: string },
    { text: string; isCorrect: boolean; exp: string },
    { text: string; isCorrect: boolean; exp: string }
  ],
  pedagogicalTip: string,
  tikzType?: string
): TrueFalseQuestion {
  const labels: ('a' | 'b' | 'c' | 'd')[] = ['a', 'b', 'c', 'd'];
  return {
    id: `${examPrefix}-p2-q${number}`,
    part: 'part2',
    number,
    topic,
    prompt,
    statements: statements.map((st, idx) => ({
      id: labels[idx],
      label: labels[idx],
      statement: st.text,
      isCorrect: st.isCorrect,
      explanation: st.exp,
    })),
    pedagogicalTip,
    ...(tikzType ? { tikzType } : {}),
  };
}

export function makeSA(
  examPrefix: string,
  number: number,
  topic: string,
  prompt: string,
  acceptableAnswers: string[],
  explanation: string,
  pedagogicalTip: string,
  unit?: string,
  tikzType?: string
): ShortAnswerQuestion {
  return {
    id: `${examPrefix}-p3-q${number}`,
    part: 'part3',
    number,
    topic,
    prompt,
    acceptableAnswers,
    explanation,
    pedagogicalTip,
    unit,
    points: 0.5,
    ...(tikzType ? { tikzType } : {}),
  };
}

export function makeSO(
  examPrefix: string,
  number: number,
  topic: string,
  problemStatement: string,
  conclusionTarget: string,
  steps: { role: string; content: string }[],
  pedagogicalTip: string,
  teacherAnalysis: string,
  points: number,
  tikzType?: string
): StepOrderingQuestion {
  return {
    id: `${examPrefix}-p4-q${number}`,
    part: 'part4',
    number,
    topic,
    problemStatement,
    conclusionTarget,
    steps: steps.map((s, idx) => ({
      id: `${examPrefix}-p4-q${number}-s${idx + 1}`,
      originalIndex: idx + 1,
      roleDescription: s.role,
      content: s.content,
    })),
    pedagogicalTip,
    teacherAnalysis,
    points,
    ...(tikzType ? { tikzType } : {}),
  };
}

export function mc(
  id: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  explanation: string,
  topic: string = 'Toán 11 — Kết nối tri thức với cuộc sống'
): MultipleChoiceQuestion {
  const keys = ['A', 'B', 'C', 'D'] as const;
  return {
    id,
    part: 'part1',
    number: 1,
    topic,
    prompt,
    options: [
      { key: 'A', content: options[0] ?? '' },
      { key: 'B', content: options[1] ?? '' },
      { key: 'C', content: options[2] ?? '' },
      { key: 'D', content: options[3] ?? '' },
    ],
    correctAnswer: keys[correctIndex] || 'A',
    explanation,
    pedagogicalTip: 'Vận dụng định nghĩa và công thức đóng khung trong SGK Toán 11 Kết nối tri thức với cuộc sống.',
    points: 0.25,
  };
}

export function tf(
  id: string,
  prompt: string,
  statementTexts: string[],
  isCorrects: boolean[],
  explanation: string,
  topic: string = 'Toán 11 — Kết nối tri thức với cuộc sống'
): TrueFalseQuestion {
  const labels: ('a' | 'b' | 'c' | 'd')[] = ['a', 'b', 'c', 'd'];
  return {
    id,
    part: 'part2',
    number: 1,
    topic,
    prompt,
    statements: labels.map((lbl, idx) => ({
      id: lbl,
      label: lbl,
      statement: statementTexts[idx] ?? '',
      isCorrect: Boolean(isCorrects[idx]),
      explanation,
    })),
    pedagogicalTip: explanation,
  };
}

export function sa(
  id: string,
  prompt: string,
  answer: number | string,
  explanation: string,
  topic: string = 'Toán 11 — Kết nối tri thức với cuộc sống'
): ShortAnswerQuestion {
  const ansStr = String(answer).trim();
  const commaStr = ansStr.replace('.', ',');
  const dotStr = ansStr.replace(',', '.');
  const acceptableAnswers = Array.from(new Set([ansStr, commaStr, dotStr]));
  return {
    id,
    part: 'part3',
    number: 1,
    topic,
    prompt,
    acceptableAnswers,
    explanation,
    pedagogicalTip: 'Tính toán chính xác và điền kết quả số theo chuẩn phiếu trả lời ngắn.',
    points: 0.5,
  };
}

export function makeLessonExam(
  id: string,
  title: string,
  description: string,
  questions: (MultipleChoiceQuestion | TrueFalseQuestion | ShortAnswerQuestion)[]
): ExamSet;
export function makeLessonExam(
  id: string,
  title: string,
  subtitle: string,
  description: string,
  part1: MultipleChoiceQuestion[],
  part2: TrueFalseQuestion[],
  part3: ShortAnswerQuestion[],
  part4: StepOrderingQuestion[],
  grade?: number
): ExamSet;
export function makeLessonExam(
  id: string,
  title: string,
  arg3: string,
  arg4: string | (MultipleChoiceQuestion | TrueFalseQuestion | ShortAnswerQuestion)[],
  part1?: MultipleChoiceQuestion[],
  part2?: TrueFalseQuestion[],
  part3?: ShortAnswerQuestion[],
  part4?: StepOrderingQuestion[],
  grade: number = 12
): ExamSet {
  if (Array.isArray(arg4)) {
    const p1 = arg4
      .filter((q): q is MultipleChoiceQuestion => q.part === 'part1')
      .map((q, idx) => ({ ...q, number: idx + 1 }));
    const p2 = arg4
      .filter((q): q is TrueFalseQuestion => q.part === 'part2')
      .map((q, idx) => ({ ...q, number: idx + 1 }));
    const p3 = arg4
      .filter((q): q is ShortAnswerQuestion => q.part === 'part3')
      .map((q, idx) => ({ ...q, number: idx + 1 }));
    return {
      id,
      title,
      subtitle: 'Toán 11 — Kết nối tri thức với cuộc sống',
      grade: 11,
      durationMinutes: 90,
      totalPoints: 10,
      description: arg3,
      part1: p1,
      part2: p2,
      part3: p3,
      part4: [],
    };
  }

  return {
    id,
    title,
    subtitle: arg3,
    grade,
    durationMinutes: 90,
    totalPoints: 10,
    description: arg4,
    part1: part1 || [],
    part2: part2 || [],
    part3: part3 || [],
    part4: part4 || [],
  };
}

export interface CompactG11LessonInput {
  id: string;
  chapterId: string;
  title: string;
  description: string;
  pageRange: string;
  keyTopics: string[];
  practiceExams: ExamSet[];
}

export function normalizeG11Lessons(
  rawLessons: CompactG11LessonInput[],
  chapterId: string,
  chapterTitle: string
): LessonInfo[] {
  return rawLessons.map((item) => {
    const pageMatch = item.pageRange.match(/(\d+)/);
    const pageNumber = pageMatch ? parseInt(pageMatch[1], 10) : 1;
    let code = item.title.split('.')[0].trim();
    if (item.id.includes('ontap-chuong')) {
      const chMatch = item.id.match(/ontap-chuong-(\d+)/);
      const romanMap: Record<string, string> = {
        '1': 'I',
        '2': 'II',
        '3': 'III',
        '4': 'IV',
        '5': 'V',
        '6': 'VI',
        '7': 'VII',
        '8': 'VIII',
        '9': 'IX',
      };
      const r = chMatch ? romanMap[chMatch[1]] || chMatch[1] : '';
      code = `Ôn tập Chương ${r}`.trim();
    } else if (item.id === 'g11-ontap-cuoi-nam') {
      code = 'Ôn tập cuối năm';
    }
    return {
      id: item.id,
      code,
      title: item.title.replace(/^Bài\s+\d+\.\s*/i, ''),
      fullName: item.title,
      chapterId,
      chapterTitle,
      pageNumber,
      coreTopics: item.keyTopics,
      practiceExams: item.practiceExams,
    };
  });
}

