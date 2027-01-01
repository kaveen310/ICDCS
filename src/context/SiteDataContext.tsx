"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  DEFAULT_BANKING_PRODUCTS,
  DEFAULT_DIRECTORS,
  DEFAULT_GALLERY,
  DEFAULT_NEWS,
  DEFAULT_PROJECTS,
  DEFAULT_SITE_SETTINGS,
  type BankingProduct,
  type DirectorItem,
  type GalleryItem,
  type LocalApplicationRecord,
  type LocalContactMessage,
  type NewsItem,
  type ProjectItem,
  type SiteSettings,
} from "@/data/siteContent";

export interface SiteDataState {
  settings: SiteSettings;
  directors: DirectorItem[];
  bankingProducts: BankingProduct[];
  projects: ProjectItem[];
  news: NewsItem[];
  gallery: GalleryItem[];
  localApplications: LocalApplicationRecord[];
  localMessages: LocalContactMessage[];
}

interface SiteDataContextValue extends SiteDataState {
  hydrated: boolean;
  updateSettings: (next: SiteSettings) => void;
  setDirectors: (next: DirectorItem[]) => void;
  setBankingProducts: (next: BankingProduct[]) => void;
  setProjects: (next: ProjectItem[]) => void;
  setNews: (next: NewsItem[]) => void;
  setGallery: (next: GalleryItem[]) => void;
  addLocalApplication: (app: LocalApplicationRecord) => void;
  updateLocalApplication: (id: string, patch: Partial<LocalApplicationRecord>) => void;
  deleteLocalApplication: (id: string) => void;
  addLocalMessage: (msg: LocalContactMessage) => void;
  updateLocalMessage: (id: string, patch: Partial<LocalContactMessage>) => void;
  deleteLocalMessage: (id: string) => void;
  resetAllToDefaults: () => void;
}

const STORAGE_KEY = "icdcs_site_data_v1";

const DEFAULT_STATE: SiteDataState = {
  settings: DEFAULT_SITE_SETTINGS,
  directors: DEFAULT_DIRECTORS,
  bankingProducts: DEFAULT_BANKING_PRODUCTS,
  projects: DEFAULT_PROJECTS,
  news: DEFAULT_NEWS,
  gallery: DEFAULT_GALLERY,
  localApplications: [],
  localMessages: [],
};

const SiteDataContext = createContext<SiteDataContextValue>({
  ...DEFAULT_STATE,
  hydrated: false,
  updateSettings: () => {},
  setDirectors: () => {},
  setBankingProducts: () => {},
  setProjects: () => {},
  setNews: () => {},
  setGallery: () => {},
  addLocalApplication: () => {},
  updateLocalApplication: () => {},
  deleteLocalApplication: () => {},
  addLocalMessage: () => {},
  updateLocalMessage: () => {},
  deleteLocalMessage: () => {},
  resetAllToDefaults: () => {},
});

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SiteDataState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SiteDataState>;
        setState({
          settings: { ...DEFAULT_SITE_SETTINGS, ...(parsed.settings || {}) },
          directors: Array.isArray(parsed.directors) ? parsed.directors : DEFAULT_DIRECTORS,
          bankingProducts: Array.isArray(parsed.bankingProducts)
            ? parsed.bankingProducts
            : DEFAULT_BANKING_PRODUCTS,
          projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PROJECTS,
          news: Array.isArray(parsed.news) ? parsed.news : DEFAULT_NEWS,
          gallery: Array.isArray(parsed.gallery) ? parsed.gallery : DEFAULT_GALLERY,
          localApplications: Array.isArray(parsed.localApplications)
            ? parsed.localApplications
            : [],
          localMessages: Array.isArray(parsed.localMessages) ? parsed.localMessages : [],
        });
      }
    } catch {
      // ignore corrupted local storage
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback((next: SiteDataState) => {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage quota exceeded (e.g., very large base64 image)
    }
  }, []);

  const updateSettings = useCallback(
    (settings: SiteSettings) => persist({ ...state, settings }),
    [state, persist]
  );

  const setDirectors = useCallback(
    (directors: DirectorItem[]) => persist({ ...state, directors }),
    [state, persist]
  );

  const setBankingProducts = useCallback(
    (bankingProducts: BankingProduct[]) => persist({ ...state, bankingProducts }),
    [state, persist]
  );

  const setProjects = useCallback(
    (projects: ProjectItem[]) => persist({ ...state, projects }),
    [state, persist]
  );

  const setNews = useCallback(
    (news: NewsItem[]) => persist({ ...state, news }),
    [state, persist]
  );

  const setGallery = useCallback(
    (gallery: GalleryItem[]) => persist({ ...state, gallery }),
    [state, persist]
  );

  const addLocalApplication = useCallback(
    (app: LocalApplicationRecord) =>
      persist({ ...state, localApplications: [app, ...state.localApplications] }),
    [state, persist]
  );

  const updateLocalApplication = useCallback(
    (id: string, patch: Partial<LocalApplicationRecord>) =>
      persist({
        ...state,
        localApplications: state.localApplications.map((a) =>
          a.id === id ? { ...a, ...patch } : a
        ),
      }),
    [state, persist]
  );

  const deleteLocalApplication = useCallback(
    (id: string) =>
      persist({
        ...state,
        localApplications: state.localApplications.filter((a) => a.id !== id),
      }),
    [state, persist]
  );

  const addLocalMessage = useCallback(
    (msg: LocalContactMessage) =>
      persist({ ...state, localMessages: [msg, ...state.localMessages] }),
    [state, persist]
  );

  const updateLocalMessage = useCallback(
    (id: string, patch: Partial<LocalContactMessage>) =>
      persist({
        ...state,
        localMessages: state.localMessages.map((m) =>
          m.id === id ? { ...m, ...patch } : m
        ),
      }),
    [state, persist]
  );

  const deleteLocalMessage = useCallback(
    (id: string) =>
      persist({
        ...state,
        localMessages: state.localMessages.filter((m) => m.id !== id),
      }),
    [state, persist]
  );

  const resetAllToDefaults = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  }, []);

  return (
    <SiteDataContext.Provider
      value={{
        ...state,
        hydrated,
        updateSettings,
        setDirectors,
        setBankingProducts,
        setProjects,
        setNews,
        setGallery,
        addLocalApplication,
        updateLocalApplication,
        deleteLocalApplication,
        addLocalMessage,
        updateLocalMessage,
        deleteLocalMessage,
        resetAllToDefaults,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
