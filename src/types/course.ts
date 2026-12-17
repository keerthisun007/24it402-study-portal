export type UnitNumber = 1 | 2 | 3 | 4 | 5;

export type ResourceLanguage = 'Tamil' | 'English' | 'Tamil + English';

export interface VideoChapter {
  time: string;
  seconds?: number;
  label: string;
  videoId?: string;
}

export interface VideoLink {
  label: string;
  url: string;
  duration: string;
  channel: string;
  language: 'Tamil' | 'English';
}

export interface RoadmapEntry {
  id: string;
  unit: UnitNumber;
  topic: string;
  title: string;
  channel: string;
  language: ResourceLanguage;
  directUrl: string;
  additionalLinks?: VideoLink[];
  duration: string;
  chaptersNote?: string;
  chapters: VideoChapter[];
  whySelected: string;
  repoUrl?: string;
  verifiedVersion?: string;
}

export interface BestVideoAttachment {
  title: string;
  channel: string;
  language: 'Tamil' | 'English';
  duration: string;
  url: string;
  timestampNote?: string;
}

export interface SyllabusItem {
  id: string;
  unit: UnitNumber;
  section: string;
  topic: string;
  isPractice?: boolean;
  mappedResourceIds: string[];
  bestVideo: BestVideoAttachment;
  companionVideos?: BestVideoAttachment[];
  mappedHint: string;
  gapNote?: string;
}

export interface StudyWatchButton {
  label: string;
  channel: string;
  language: 'Tamil' | 'English';
  duration: string;
  url: string;
}

export interface StudyDayTask {
  id: string;
  week: number;
  dayRange: string;
  focus: string;
  watchLinks: StudyWatchButton[];
  watchTasks: string[];
  practiceTask: string;
  exerciseNumber?: number;
  resourceIds: string[];
}

export interface VersionMigrationItem {
  id: string;
  area: string;
  verifiedInCourses: string;
  comparisons: {
    versionLabel: string;
    packageSpec: string;
    keySyntax: string[];
    examNote: string;
  }[];
  watchOut: string;
}

export interface PracticalExercise {
  id: string;
  number: number;
  unit: UnitNumber;
  title: string;
  syllabusFocus: string[];
  objective: string;
  acceptanceChecks: string[];
  filename: string;
  starterCode: string;
}
