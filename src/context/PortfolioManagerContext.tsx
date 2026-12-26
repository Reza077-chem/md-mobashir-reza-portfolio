import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  INITIAL_AWARDS,
  INITIAL_CERTIFICATES,
  INITIAL_CHANNELS,
  INITIAL_PRESENTATIONS,
  INITIAL_PUBLICATIONS,
  INITIAL_TRAININGS,
  INITIAL_VIDEOS,
  type CertificateItem,
  type CredentialItem,
  type PresentationItem,
  type PublicationItem,
  type SocialChannelItem,
  type VideoItem,
} from '../data/portfolioData';
import {
  clearAllFileRecords,
  deleteFileRecord,
  formatBytes,
  getAllFileRecords,
  readFileAsDataUrl,
  saveFileRecord,
  type StoredFileRecord,
} from '../utils/fileStore';
import { useToast } from '../components/Toast';

const STATE_KEY = 'mmr_portfolio_manager_state_v1';
const MANAGER_PIN = '2026';

interface PersistedPortfolioState {
  dates: Record<string, string>;
  publications: PublicationItem[];
  presentations: PresentationItem[];
  trainings: CredentialItem[];
  awards: CredentialItem[];
  certificates: CertificateItem[];
  videos: VideoItem[];
  channels: SocialChannelItem[];
}

const DEFAULT_STATE: PersistedPortfolioState = {
  dates: {},
  publications: INITIAL_PUBLICATIONS,
  presentations: INITIAL_PRESENTATIONS,
  trainings: INITIAL_TRAININGS,
  awards: INITIAL_AWARDS,
  certificates: INITIAL_CERTIFICATES,
  videos: INITIAL_VIDEOS,
  channels: INITIAL_CHANNELS,
};

interface PortfolioManagerContextValue {
  isEditMode: boolean;
  pinModalOpen: boolean;
  openPinModal: () => void;
  closePinModal: () => void;
  unlockWithPin: (pin: string) => boolean;
  lockEditMode: () => void;

  // Dates
  getDate: (key: string, fallback: string) => string;
  setDate: (key: string, value: string) => void;

  // Dynamic Collections
  publications: PublicationItem[];
  addPublication: (item: PublicationItem, file?: File | null) => Promise<void>;
  removePublication: (id: string) => void;

  presentations: PresentationItem[];
  addPresentation: (item: PresentationItem, file?: File | null) => Promise<void>;
  removePresentation: (id: string) => void;

  trainings: CredentialItem[];
  addTraining: (item: CredentialItem, file?: File | null) => Promise<void>;
  removeTraining: (id: string) => void;

  awards: CredentialItem[];
  addAward: (item: CredentialItem, file?: File | null) => Promise<void>;
  removeAward: (id: string) => void;

  certificates: CertificateItem[];
  addCertificate: (item: CertificateItem, file?: File | null) => Promise<void>;
  removeCertificate: (id: string) => void;

  videos: VideoItem[];
  updateVideo: (id: string, patch: Partial<VideoItem>) => void;
  addVideo: (item: VideoItem) => void;
  removeVideo: (id: string) => void;

  channels: SocialChannelItem[];
  updateChannel: (id: string, patch: Partial<SocialChannelItem>) => void;

  // Files (IndexedDB-backed)
  files: Record<string, StoredFileRecord>;
  attachFile: (fileId: string, file: File) => Promise<StoredFileRecord | null>;
  removeFile: (fileId: string) => Promise<void>;

  // Backup & Restore
  exportBackup: () => void;
  importBackup: (file: File) => Promise<void>;
  resetToDefaults: () => Promise<void>;
}

const PortfolioManagerContext = createContext<PortfolioManagerContextValue | undefined>(undefined);

function loadPersistedState(): PersistedPortfolioState {
  try {
    const raw = window.localStorage.getItem(STATE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedPortfolioState>;
    return {
      dates: parsed.dates && typeof parsed.dates === 'object' ? parsed.dates : {},
      publications: Array.isArray(parsed.publications) ? parsed.publications : INITIAL_PUBLICATIONS,
      presentations: Array.isArray(parsed.presentations) ? parsed.presentations : INITIAL_PRESENTATIONS,
      trainings: Array.isArray(parsed.trainings) ? parsed.trainings : INITIAL_TRAININGS,
      awards: Array.isArray(parsed.awards) ? parsed.awards : INITIAL_AWARDS,
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : INITIAL_CERTIFICATES,
      videos: Array.isArray(parsed.videos) ? parsed.videos : INITIAL_VIDEOS,
      channels: Array.isArray(parsed.channels) ? parsed.channels : INITIAL_CHANNELS,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function PortfolioManagerProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();
  const [state, setState] = useState<PersistedPortfolioState>(loadPersistedState);
  const [files, setFiles] = useState<Record<string, StoredFileRecord>>({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [pinModalOpen, setPinModalOpen] = useState(false);

  // Load persisted files from IndexedDB once on mount
  useEffect(() => {
    let active = true;
    getAllFileRecords().then((records) => {
      if (!active) return;
      const map: Record<string, StoredFileRecord> = {};
      for (const rec of records) {
        map[rec.id] = rec;
      }
      setFiles(map);
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist structured metadata automatically to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota fallback
    }
  }, [state]);

  const openPinModal = useCallback(() => setPinModalOpen(true), []);
  const closePinModal = useCallback(() => setPinModalOpen(false), []);

  const unlockWithPin = useCallback(
    (pin: string) => {
      if (pin.trim() === MANAGER_PIN) {
        setIsEditMode(true);
        setPinModalOpen(false);
        showToast('Portfolio Manager unlocked (Edit Mode active).', 'success');
        return true;
      }
      return false;
    },
    [showToast]
  );

  const lockEditMode = useCallback(() => {
    setIsEditMode(false);
    showToast('Edit Mode locked. Changes saved locally.', 'info');
  }, [showToast]);

  const getDate = useCallback(
    (key: string, fallback: string) => state.dates[key] ?? fallback,
    [state.dates]
  );

  const setDate = useCallback(
    (key: string, value: string) => {
      const cleaned = value.trim();
      setState((prev) => ({
        ...prev,
        dates: { ...prev.dates, [key]: cleaned },
      }));
      showToast('Date updated and saved.', 'success');
    },
    [showToast]
  );

  const attachFile = useCallback(
    async (fileId: string, file: File): Promise<StoredFileRecord | null> => {
      try {
        const dataUrl = await readFileAsDataUrl(file);
        const record: StoredFileRecord = {
          id: fileId,
          name: file.name,
          type: file.type || 'application/octet-stream',
          size: file.size,
          sizeLabel: formatBytes(file.size),
          uploadedAt: new Date().toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
          dataUrl,
        };
        setFiles((prev) => ({ ...prev, [fileId]: record }));
        const saved = await saveFileRecord(record);
        showToast(
          saved
            ? `${file.name} uploaded and saved.`
            : `${file.name} attached for this session.`,
          'success'
        );
        return record;
      } catch {
        showToast('Could not read the selected file.', 'error');
        return null;
      }
    },
    [showToast]
  );

  const removeFile = useCallback(
    async (fileId: string) => {
      setFiles((prev) => {
        const copy = { ...prev };
        delete copy[fileId];
        return copy;
      });
      await deleteFileRecord(fileId);
      showToast('Attachment removed.', 'info');
    },
    [showToast]
  );

  const addPublication = useCallback(
    async (item: PublicationItem, file?: File | null) => {
      const fileId = file ? `pub-file-${item.id}` : undefined;
      if (file && fileId) {
        await attachFile(fileId, file);
      }
      setState((prev) => ({
        ...prev,
        publications: [{ ...item, fileId: fileId ?? item.fileId }, ...prev.publications],
      }));
      showToast('New publication added.', 'success');
    },
    [attachFile, showToast]
  );

  const removePublication = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        publications: prev.publications.filter((p) => p.id !== id),
      }));
      showToast('Publication removed.', 'info');
    },
    [showToast]
  );

  const addPresentation = useCallback(
    async (item: PresentationItem, file?: File | null) => {
      const fileId = file ? `pres-file-${item.id}` : undefined;
      if (file && fileId) {
        await attachFile(fileId, file);
      }
      setState((prev) => ({
        ...prev,
        presentations: [{ ...item, fileId: fileId ?? item.fileId }, ...prev.presentations],
      }));
      showToast('New presentation added.', 'success');
    },
    [attachFile, showToast]
  );

  const removePresentation = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        presentations: prev.presentations.filter((p) => p.id !== id),
      }));
      showToast('Presentation removed.', 'info');
    },
    [showToast]
  );

  const addTraining = useCallback(
    async (item: CredentialItem, file?: File | null) => {
      const fileId = file ? `train-file-${item.id}` : undefined;
      if (file && fileId) {
        await attachFile(fileId, file);
      }
      setState((prev) => ({
        ...prev,
        trainings: [{ ...item, fileId: fileId ?? item.fileId }, ...prev.trainings],
      }));
      showToast('Training / certificate added.', 'success');
    },
    [attachFile, showToast]
  );

  const removeTraining = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        trainings: prev.trainings.filter((t) => t.id !== id),
      }));
      showToast('Training record removed.', 'info');
    },
    [showToast]
  );

  const addAward = useCallback(
    async (item: CredentialItem, file?: File | null) => {
      const fileId = file ? `award-file-${item.id}` : undefined;
      if (file && fileId) {
        await attachFile(fileId, file);
      }
      setState((prev) => ({
        ...prev,
        awards: [{ ...item, fileId: fileId ?? item.fileId }, ...prev.awards],
      }));
      showToast('Award / scholarship added.', 'success');
    },
    [attachFile, showToast]
  );

  const removeAward = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        awards: prev.awards.filter((a) => a.id !== id),
      }));
      showToast('Award removed.', 'info');
    },
    [showToast]
  );

  const addCertificate = useCallback(
    async (item: CertificateItem, file?: File | null) => {
      const fileId = file ? `cert-file-${item.id}` : undefined;
      if (file && fileId) {
        await attachFile(fileId, file);
      }
      setState((prev) => ({
        ...prev,
        certificates: [{ ...item, fileId: fileId ?? item.fileId }, ...prev.certificates],
      }));
      showToast('Certificate uploaded and added to gallery.', 'success');
    },
    [attachFile, showToast]
  );

  const removeCertificate = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        certificates: prev.certificates.filter((c) => c.id !== id),
      }));
      showToast('Certificate removed.', 'info');
    },
    [showToast]
  );

  const updateVideo = useCallback(
    (id: string, patch: Partial<VideoItem>) => {
      setState((prev) => ({
        ...prev,
        videos: prev.videos.map((v) => (v.id === id ? { ...v, ...patch } : v)),
      }));
      showToast('Video showcase updated.', 'success');
    },
    [showToast]
  );

  const addVideo = useCallback(
    (item: VideoItem) => {
      setState((prev) => ({
        ...prev,
        videos: [item, ...prev.videos],
      }));
      showToast('Video added to showcase.', 'success');
    },
    [showToast]
  );

  const removeVideo = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        videos: prev.videos.filter((v) => v.id !== id),
      }));
      showToast('Video removed.', 'info');
    },
    [showToast]
  );

  const updateChannel = useCallback(
    (id: string, patch: Partial<SocialChannelItem>) => {
      setState((prev) => ({
        ...prev,
        channels: prev.channels.map((ch) => (ch.id === id ? { ...ch, ...patch } : ch)),
      }));
      showToast('Channel updated.', 'success');
    },
    [showToast]
  );

  const exportBackup = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      version: 1,
      data: state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `md-mobashir-reza-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup exported (.json).', 'success');
  }, [state, showToast]);

  const importBackup = useCallback(
    async (file: File) => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text) as { data?: Partial<PersistedPortfolioState> } & Partial<PersistedPortfolioState>;
        const nextData = parsed.data ?? parsed;
        setState({
          dates: nextData.dates && typeof nextData.dates === 'object' ? nextData.dates : {},
          publications: Array.isArray(nextData.publications) ? nextData.publications : INITIAL_PUBLICATIONS,
          presentations: Array.isArray(nextData.presentations) ? nextData.presentations : INITIAL_PRESENTATIONS,
          trainings: Array.isArray(nextData.trainings) ? nextData.trainings : INITIAL_TRAININGS,
          awards: Array.isArray(nextData.awards) ? nextData.awards : INITIAL_AWARDS,
          certificates: Array.isArray(nextData.certificates) ? nextData.certificates : INITIAL_CERTIFICATES,
          videos: Array.isArray(nextData.videos) ? nextData.videos : INITIAL_VIDEOS,
          channels: Array.isArray(nextData.channels) ? nextData.channels : INITIAL_CHANNELS,
        });
        showToast('Backup restored successfully.', 'success');
      } catch {
        showToast('Invalid backup JSON file.', 'error');
      }
    },
    [showToast]
  );

  const resetToDefaults = useCallback(async () => {
    setState(DEFAULT_STATE);
    setFiles({});
    await clearAllFileRecords();
    try {
      window.localStorage.removeItem(STATE_KEY);
    } catch {
      // Ignore storage clear errors
    }
    showToast('Portfolio reset to default content.', 'info');
  }, [showToast]);

  return (
    <PortfolioManagerContext.Provider
      value={{
        isEditMode,
        pinModalOpen,
        openPinModal,
        closePinModal,
        unlockWithPin,
        lockEditMode,
        getDate,
        setDate,
        publications: state.publications,
        addPublication,
        removePublication,
        presentations: state.presentations,
        addPresentation,
        removePresentation,
        trainings: state.trainings,
        addTraining,
        removeTraining,
        awards: state.awards,
        addAward,
        removeAward,
        certificates: state.certificates,
        addCertificate,
        removeCertificate,
        videos: state.videos,
        updateVideo,
        addVideo,
        removeVideo,
        channels: state.channels,
        updateChannel,
        files,
        attachFile,
        removeFile,
        exportBackup,
        importBackup,
        resetToDefaults,
      }}
    >
      {children}
    </PortfolioManagerContext.Provider>
  );
}

export function usePortfolioManager() {
  const ctx = useContext(PortfolioManagerContext);
  if (!ctx) {
    throw new Error('usePortfolioManager must be used within PortfolioManagerProvider');
  }
  return ctx;
}
