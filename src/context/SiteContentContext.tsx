"use client";

import React from "react";
import type { JobRecord, SiteContent, IntakeData } from "@/types/SiteContent";
import { createMockContent } from "@/types/SiteContent";

type Ctx = {
  content: SiteContent;
  jobs: JobRecord[];
  setContent: (updater: (prev: SiteContent) => SiteContent) => void;
  setIntake: (updater: (prev: IntakeData | undefined) => IntakeData) => void;
  setAccent: (accent: string) => void;
  setJobs: (updater: (prev: JobRecord[]) => JobRecord[]) => void;
  reset: () => void;
  loadMock: () => void;
};

const LS_KEY = "site-content-draft";

function loadFromStorage(): SiteContent | null {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? (JSON.parse(raw) as SiteContent) : null;
  } catch {
    return null;
  }
}

function saveToStorage(content: SiteContent) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(content));
  } catch {
    // ignore
  }
}

const SiteContentContext = React.createContext<Ctx | undefined>(undefined);

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [content, setContentState] = React.useState<SiteContent>(() => {
    const saved = typeof window !== "undefined" ? loadFromStorage() : null;
    return saved ?? createMockContent();
  });
  const [jobs, setJobsState] = React.useState<JobRecord[]>([]);

  const setContent = React.useCallback((updater: (prev: SiteContent) => SiteContent) => {
    setContentState((prev) => {
      const next = updater(prev);
      if (typeof window !== "undefined") saveToStorage(next);
      return next;
    });
  }, []);

  const setIntake = React.useCallback(
    (updater: (prev: IntakeData | undefined) => IntakeData) => {
      setContent((prev) => ({ ...prev, intake: updater(prev.intake) }));
    },
    [setContent]
  );

  const setAccent = React.useCallback(
    (accent: string) => {
      setContent((prev) => ({ ...prev, meta: { ...prev.meta, accent } }));
    },
    [setContent]
  );

  const setJobs = React.useCallback((updater: (prev: JobRecord[]) => JobRecord[]) => {
    setJobsState((prev) => updater(prev));
  }, []);

  const reset = React.useCallback(() => {
    const mock = createMockContent();
    setContentState(mock);
    if (typeof window !== "undefined") saveToStorage(mock);
    setJobsState([]);
  }, []);

  const loadMock = React.useCallback(() => {
    const mock = createMockContent();
    setContentState(mock);
    if (typeof window !== "undefined") saveToStorage(mock);
  }, []);

  const value: Ctx = {
    content,
    jobs,
    setContent,
    setIntake,
    setAccent,
    setJobs,
    reset,
    loadMock,
  };

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
};

export function useSiteContent(): Ctx {
  const ctx = React.useContext(SiteContentContext);
  if (!ctx) throw new Error("useSiteContent must be used within SiteContentProvider");
  return ctx;
}

