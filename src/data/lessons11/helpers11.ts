import {
  ExamSet,
  MultipleChoiceQuestion,
  TrueFalseQuestion,
  ShortAnswerQuestion,
  StepOrderingQuestion,
} from '../../types/exam';
import { makeMC, makeTF, makeSA, makeSO } from '../lessons/helpers';

export { makeMC, makeTF, makeSA, makeSO };

export function makeLesson11Exam(
  id: string,
  title: string,
  subtitle: string,
  description: string,
  part1: MultipleChoiceQuestion[],
  part2: TrueFalseQuestion[],
  part3: ShortAnswerQuestion[],
  part4: StepOrderingQuestion[]
): ExamSet {
  return {
    id,
    title,
    subtitle,
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description,
    part1,
    part2,
    part3,
    part4,
  };
}
