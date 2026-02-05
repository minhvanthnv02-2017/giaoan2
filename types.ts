
export interface Lesson {
  id: string;
  title: string;
  theme: string;
  objectives: string[];
  periods?: number;
  grade?: string;
  subject?: string;
  isSaved?: boolean;
}

export interface Competency {
  id: string;
  code: string; // Ví dụ: 1.1.CB1a
  name: string;
  description: string;
  level: 'Basic' | 'Intermediate' | 'Advanced';
}

export interface LessonCompetencyMapping {
  lessonId: string;
  competencyIds: string[];
  isSaved?: boolean;
}

export enum Step {
  UPLOAD_REVIEW = 1,
  COMPETENCIES = 2,
  EXPORT = 3
}

export interface GeneratedPlan {
  id: string;
  lessonId: string;
  content: string;
  lastEdited: string;
}
