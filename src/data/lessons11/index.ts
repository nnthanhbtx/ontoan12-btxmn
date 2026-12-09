import { ChapterGroup, LessonInfo } from '../lessons/types';
import { ExamSet } from '../../types/exam';
import { G11_CHAPTER_1_LESSONS, G11_CHAPTER_2_LESSONS } from './chapter1And2';
import { G11_CHAPTER_3_LESSONS, G11_CHAPTER_4_LESSONS } from './chapter3And4';
import { G11_CHAPTER_5_LESSONS, G11_CHAPTER_6_LESSONS } from './chapter5And6';
import { G11_CHAPTER_7_LESSONS } from './chapter7Lessons';
import { G11_CHAPTER_8_LESSONS } from './chapter8Lessons';
import { G11_CHAPTER_9_LESSONS, G11_YEAR_END_REVIEW_LESSONS } from './chapter9AndReview';

export const LESSON_CHAPTERS_11: ChapterGroup[] = [
  {
    id: 'g11-c1',
    code: 'Chương I',
    title: 'Hàm số lượng giác và phương trình lượng giác',
    lessons: G11_CHAPTER_1_LESSONS,
  },
  {
    id: 'g11-c2',
    code: 'Chương II',
    title: 'Dãy số. Cấp số cộng và cấp số nhân',
    lessons: G11_CHAPTER_2_LESSONS,
  },
  {
    id: 'g11-c3',
    code: 'Chương III',
    title: 'Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm',
    lessons: G11_CHAPTER_3_LESSONS,
  },
  {
    id: 'g11-c4',
    code: 'Chương IV',
    title: 'Quan hệ song song trong không gian',
    lessons: G11_CHAPTER_4_LESSONS,
  },
  {
    id: 'g11-c5',
    code: 'Chương V',
    title: 'Giới hạn. Hàm số liên tục',
    lessons: G11_CHAPTER_5_LESSONS,
  },
  {
    id: 'g11-c6',
    code: 'Chương VI',
    title: 'Hàm số mũ và hàm số lôgarit',
    lessons: G11_CHAPTER_6_LESSONS,
  },
  {
    id: 'g11-c7',
    code: 'Chương VII',
    title: 'Quan hệ vuông góc trong không gian',
    lessons: G11_CHAPTER_7_LESSONS,
  },
  {
    id: 'g11-c8',
    code: 'Chương VIII',
    title: 'Các quy tắc tính xác suất',
    lessons: G11_CHAPTER_8_LESSONS,
  },
  {
    id: 'g11-c9',
    code: 'Chương IX',
    title: 'Đạo hàm & Ôn tập cuối năm',
    lessons: [...G11_CHAPTER_9_LESSONS, ...G11_YEAR_END_REVIEW_LESSONS],
  },
];

export const ALL_LESSONS_11: LessonInfo[] = LESSON_CHAPTERS_11.flatMap((c) => c.lessons);
export const ALL_LESSON_EXAMS_11: ExamSet[] = ALL_LESSONS_11.flatMap((l) => l.practiceExams);

