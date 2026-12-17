import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { STUDY_PLAN } from '../data/studyPlan';
import { PRACTICAL_EXERCISES } from '../data/exercises';
import { StudyDayTask, SyllabusItem, UnitNumber } from '../types/course';

export type TopicConfidence = 'review' | 'mastered';

export interface DailyActivityLog {
  minutes: number;
  actions: number;
}

export interface ProgressState {
  watchedVideos: string[];
  theoryDone: string[];
  labDone: string[];
  planDone: string[];
  exercisesDone: string[];
  confidenceByTopic: Record<string, TopicConfidence>;
  dailyGoalMinutes: number;
  dailyActivity: Record<string, DailyActivityLog>;
}

const STORAGE_KEY = '24it402_study_progress_v1';

const DEFAULT_STATE: ProgressState = {
  watchedVideos: [],
  theoryDone: [],
  labDone: [],
  planDone: [],
  exercisesDone: [],
  confidenceByTopic: {},
  dailyGoalMinutes: 90,
  dailyActivity: {}
};

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(date: Date, delta: number): Date {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setDate(copy.getDate() + delta);
  return copy;
}

function formatDayShort(date: Date): string {
  const names = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  return names[date.getDay()];
}

export interface RecentDayEntry {
  dateKey: string;
  dayNum: number;
  shortDay: string;
  minutes: number;
  actions: number;
  isToday: boolean;
}

export interface UnitMasterySummary {
  unit: UnitNumber;
  total: number;
  theoryDone: number;
  labDone: number;
  mastered: number;
  review: number;
  percent: number;
}

interface ProgressContextValue {
  state: ProgressState;
  toggleItem: (
    bucket: 'watchedVideos' | 'theoryDone' | 'labDone' | 'planDone' | 'exercisesDone',
    id: string
  ) => void;
  cycleConfidence: (topicId: string) => void;
  toggleReviewFlag: (topicId: string) => void;
  logStudyMinutes: (minutes: number) => void;
  setDailyGoalMinutes: (minutes: number) => void;
  setAllInUnitTheory: (unitIds: string[], mark: boolean) => void;
  exportProgressJson: () => string;
  importProgressJson: (rawJson: string) => boolean;
  resetAll: () => void;
  stats: {
    watchedCount: number;
    totalVideos: number;
    theoryCount: number;
    labCount: number;
    totalSyllabus: number;
    planCount: number;
    totalPlan: number;
    exercisesCount: number;
    totalExercises: number;
    masteredCount: number;
    reviewCount: number;
    todayMinutes: number;
    todayActions: number;
    totalMinutes: number;
    currentStreak: number;
    activeDaysCount: number;
    recent14Days: RecentDayEntry[];
    unitStats: UnitMasterySummary[];
    nextPlanDay: StudyDayTask | null;
    nextTopic: SyllabusItem | null;
    overallPercent: number;
  };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function sanitizeState(parsed: Partial<ProgressState> | null | undefined): ProgressState {
  if (!parsed || typeof parsed !== 'object') return DEFAULT_STATE;

  const cleanConfidence: Record<string, TopicConfidence> = {};
  if (parsed.confidenceByTopic && typeof parsed.confidenceByTopic === 'object') {
    for (const [k, v] of Object.entries(parsed.confidenceByTopic)) {
      if (v === 'review' || v === 'mastered') cleanConfidence[k] = v;
    }
  }

  const cleanActivity: Record<string, DailyActivityLog> = {};
  if (parsed.dailyActivity && typeof parsed.dailyActivity === 'object') {
    for (const [k, v] of Object.entries(parsed.dailyActivity)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && v && typeof v === 'object') {
        const mins = Math.max(0, Math.round(Number((v as DailyActivityLog).minutes) || 0));
        const acts = Math.max(0, Math.round(Number((v as DailyActivityLog).actions) || 0));
        if (mins > 0 || acts > 0) cleanActivity[k] = { minutes: mins, actions: acts };
      }
    }
  }

  const goal = Number(parsed.dailyGoalMinutes);
  return {
    watchedVideos: Array.isArray(parsed.watchedVideos) ? parsed.watchedVideos.filter(x => typeof x === 'string') : [],
    theoryDone: Array.isArray(parsed.theoryDone) ? parsed.theoryDone.filter(x => typeof x === 'string') : [],
    labDone: Array.isArray(parsed.labDone) ? parsed.labDone.filter(x => typeof x === 'string') : [],
    planDone: Array.isArray(parsed.planDone) ? parsed.planDone.filter(x => typeof x === 'string') : [],
    exercisesDone: Array.isArray(parsed.exercisesDone) ? parsed.exercisesDone.filter(x => typeof x === 'string') : [],
    confidenceByTopic: cleanConfidence,
    dailyGoalMinutes: [60, 90, 120].includes(goal) ? goal : 90,
    dailyActivity: cleanActivity
  };
}

function loadInitial(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return sanitizeState(JSON.parse(raw) as Partial<ProgressState>);
  } catch {
    return DEFAULT_STATE;
  }
}

function bumpTodayActivity(
  activity: Record<string, DailyActivityLog>,
  deltaMinutes: number,
  deltaActions: number
): Record<string, DailyActivityLog> {
  const key = getLocalDateKey();
  const prev = activity[key] ?? { minutes: 0, actions: 0 };
  return {
    ...activity,
    [key]: {
      minutes: Math.max(0, prev.minutes + deltaMinutes),
      actions: Math.max(0, prev.actions + deltaActions)
    }
  };
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota/private-browsing write errors
    }
  }, [state]);

  const toggleItem = (
    bucket: 'watchedVideos' | 'theoryDone' | 'labDone' | 'planDone' | 'exercisesDone',
    id: string
  ) => {
    setState(prev => {
      const list = prev[bucket];
      const adding = !list.includes(id);
      const next = adding ? [...list, id] : list.filter(x => x !== id);
      return {
        ...prev,
        [bucket]: next,
        dailyActivity: adding ? bumpTodayActivity(prev.dailyActivity, 0, 1) : prev.dailyActivity
      };
    });
  };

  const cycleConfidence = (topicId: string) => {
    setState(prev => {
      const cur = prev.confidenceByTopic[topicId];
      const nextMap = { ...prev.confidenceByTopic };
      if (!cur) nextMap[topicId] = 'mastered';
      else if (cur === 'mastered') nextMap[topicId] = 'review';
      else delete nextMap[topicId];
      return {
        ...prev,
        confidenceByTopic: nextMap,
        dailyActivity: bumpTodayActivity(prev.dailyActivity, 0, 1)
      };
    });
  };

  const toggleReviewFlag = (topicId: string) => {
    setState(prev => {
      const isRev = prev.confidenceByTopic[topicId] === 'review';
      const nextMap = { ...prev.confidenceByTopic };
      if (isRev) delete nextMap[topicId];
      else nextMap[topicId] = 'review';
      return {
        ...prev,
        confidenceByTopic: nextMap,
        dailyActivity: !isRev ? bumpTodayActivity(prev.dailyActivity, 0, 1) : prev.dailyActivity
      };
    });
  };

  const logStudyMinutes = (minutes: number) => {
    if (!Number.isFinite(minutes) || minutes <= 0) return;
    setState(prev => ({
      ...prev,
      dailyActivity: bumpTodayActivity(prev.dailyActivity, Math.round(minutes), 0)
    }));
  };

  const setDailyGoalMinutes = (minutes: number) => {
    setState(prev => ({ ...prev, dailyGoalMinutes: minutes }));
  };

  const setAllInUnitTheory = (unitIds: string[], mark: boolean) => {
    setState(prev => {
      const current = new Set(prev.theoryDone);
      let addedAny = false;
      for (const id of unitIds) {
        if (mark && !current.has(id)) {
          current.add(id);
          addedAny = true;
        } else if (!mark) {
          current.delete(id);
        }
      }
      return {
        ...prev,
        theoryDone: [...current],
        dailyActivity: addedAny ? bumpTodayActivity(prev.dailyActivity, 0, 1) : prev.dailyActivity
      };
    });
  };

  const exportProgressJson = () => JSON.stringify(state, null, 2);

  const importProgressJson = (rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<ProgressState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setState(sanitizeState(parsed));
      return true;
    } catch {
      return false;
    }
  };

  const resetAll = () => setState(DEFAULT_STATE);

  const stats = useMemo(() => {
    const totalVideos = ROADMAP_ENTRIES.length;
    const totalSyllabus = SYLLABUS_ITEMS.length;
    const totalPlan = STUDY_PLAN.length;
    const totalExercises = PRACTICAL_EXERCISES.length;

    const watchedCount = state.watchedVideos.length;
    const theoryCount = state.theoryDone.length;
    const labCount = state.labDone.length;
    const planCount = state.planDone.length;
    const exercisesCount = state.exercisesDone.length;

    const masteredCount = Object.values(state.confidenceByTopic).filter(v => v === 'mastered').length;
    const reviewCount = Object.values(state.confidenceByTopic).filter(v => v === 'review').length;

    const today = new Date();
    const todayKey = getLocalDateKey(today);
    const todayLog = state.dailyActivity[todayKey] ?? { minutes: 0, actions: 0 };

    let totalMinutes = 0;
    let activeDaysCount = 0;
    for (const log of Object.values(state.dailyActivity)) {
      totalMinutes += log.minutes;
      if (log.minutes > 0 || log.actions > 0) activeDaysCount += 1;
    }

    // Calculate consecutive study streak (counts from today, or yesterday if not logged today yet)
    const hasActivity = (key: string) => {
      const entry = state.dailyActivity[key];
      return Boolean(entry && (entry.minutes > 0 || entry.actions > 0));
    };

    let currentStreak = 0;
    let cursorOffset = hasActivity(todayKey) ? 0 : -1;
    while (true) {
      const k = getLocalDateKey(addDays(today, cursorOffset));
      if (!hasActivity(k)) break;
      currentStreak += 1;
      cursorOffset -= 1;
    }

    const recent14Days: RecentDayEntry[] = [];
    for (let offset = -13; offset <= 0; offset += 1) {
      const d = addDays(today, offset);
      const k = getLocalDateKey(d);
      const entry = state.dailyActivity[k] ?? { minutes: 0, actions: 0 };
      recent14Days.push({
        dateKey: k,
        dayNum: d.getDate(),
        shortDay: formatDayShort(d),
        minutes: entry.minutes,
        actions: entry.actions,
        isToday: offset === 0
      });
    }

    const unitStats: UnitMasterySummary[] = ([1, 2, 3, 4, 5] as UnitNumber[]).map(u => {
      const items = SYLLABUS_ITEMS.filter(x => x.unit === u);
      const tDone = items.filter(x => state.theoryDone.includes(x.id)).length;
      const lDone = items.filter(x => state.labDone.includes(x.id)).length;
      const mastered = items.filter(x => state.confidenceByTopic[x.id] === 'mastered').length;
      const review = items.filter(x => state.confidenceByTopic[x.id] === 'review').length;
      const denom = items.length * 2;
      return {
        unit: u,
        total: items.length,
        theoryDone: tDone,
        labDone: lDone,
        mastered,
        review,
        percent: denom > 0 ? Math.round(((tDone + lDone) / denom) * 100) : 0
      };
    });

    const nextPlanDay = STUDY_PLAN.find(d => !state.planDone.includes(d.id)) ?? null;
    const nextTopic =
      SYLLABUS_ITEMS.find(s => state.confidenceByTopic[s.id] === 'review') ??
      SYLLABUS_ITEMS.find(s => !state.theoryDone.includes(s.id)) ??
      SYLLABUS_ITEMS.find(s => !state.labDone.includes(s.id)) ??
      null;

    const totalPossible = totalVideos + totalSyllabus * 2 + totalPlan + totalExercises;
    const totalDone = watchedCount + theoryCount + labCount + planCount + exercisesCount;
    const overallPercent = totalPossible > 0 ? Math.round((totalDone / totalPossible) * 100) : 0;

    return {
      watchedCount,
      totalVideos,
      theoryCount,
      labCount,
      totalSyllabus,
      planCount,
      totalPlan,
      exercisesCount,
      totalExercises,
      masteredCount,
      reviewCount,
      todayMinutes: todayLog.minutes,
      todayActions: todayLog.actions,
      totalMinutes,
      currentStreak,
      activeDaysCount,
      recent14Days,
      unitStats,
      nextPlanDay,
      nextTopic,
      overallPercent
    };
  }, [state]);

  return (
    <ProgressContext.Provider
      value={{
        state,
        toggleItem,
        cycleConfidence,
        toggleReviewFlag,
        logStudyMinutes,
        setDailyGoalMinutes,
        setAllInUnitTheory,
        exportProgressJson,
        importProgressJson,
        resetAll,
        stats
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
