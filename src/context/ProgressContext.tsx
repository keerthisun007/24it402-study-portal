import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { STUDY_PLAN } from '../data/studyPlan';
import { PRACTICAL_EXERCISES } from '../data/exercises';

export interface ProgressState {
  watchedVideos: string[];
  theoryDone: string[];
  labDone: string[];
  planDone: string[];
  exercisesDone: string[];
}

const STORAGE_KEY = '24it402_study_progress_v1';

const DEFAULT_STATE: ProgressState = {
  watchedVideos: [],
  theoryDone: [],
  labDone: [],
  planDone: [],
  exercisesDone: []
};

interface ProgressContextValue {
  state: ProgressState;
  toggleItem: (bucket: keyof ProgressState, id: string) => void;
  setAllInUnitTheory: (unitIds: string[], mark: boolean) => void;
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
    overallPercent: number;
  };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadInitial(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      watchedVideos: Array.isArray(parsed.watchedVideos) ? parsed.watchedVideos : [],
      theoryDone: Array.isArray(parsed.theoryDone) ? parsed.theoryDone : [],
      labDone: Array.isArray(parsed.labDone) ? parsed.labDone : [],
      planDone: Array.isArray(parsed.planDone) ? parsed.planDone : [],
      exercisesDone: Array.isArray(parsed.exercisesDone) ? parsed.exercisesDone : []
    };
  } catch {
    return DEFAULT_STATE;
  }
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

  const toggleItem = (bucket: keyof ProgressState, id: string) => {
    setState(prev => {
      const list = prev[bucket];
      const next = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
      return { ...prev, [bucket]: next };
    });
  };

  const setAllInUnitTheory = (unitIds: string[], mark: boolean) => {
    setState(prev => {
      const current = new Set(prev.theoryDone);
      for (const id of unitIds) {
        if (mark) current.add(id);
        else current.delete(id);
      }
      return { ...prev, theoryDone: [...current] };
    });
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
      overallPercent
    };
  }, [state]);

  return (
    <ProgressContext.Provider value={{ state, toggleItem, setAllInUnitTheory, resetAll, stats }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
