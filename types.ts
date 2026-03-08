
export type ContentType = 'note' | 'summary' | 'explanation' | 'project' | 'question-paper' | 'concept-note';
export type AcademicLevel = 'school' | 'university';

export interface SavedItem {
  id: string;
  title: string;
  subject: string;
  type: ContentType;
  level: AcademicLevel;
  content: string;
  createdAt: number;
  isLocked: boolean;
}

export interface SavedFile {
  id: string;
  title: string;
  url?: string;
  content?: string;
  type: string;
  savedAt: number;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export enum AppRoute {
  DASHBOARD = 'dashboard',
  STUDY_ASSISTANT = 'assistant',
  CONCEPT_NOTES = 'concept-notes',
  PROJECT_PLANNER = 'projects',
  QUESTION_GENERATOR = 'questions',
  LIBRARY = 'library',
  SAVE_FILES = 'save-files',
  SETTINGS = 'settings',
  FEEDBACK = 'feedback'
}
