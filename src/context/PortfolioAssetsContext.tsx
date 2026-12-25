import React, { createContext, useContext, useState } from 'react';

interface UploadedDocument {
  name: string;
  url: string;
  sizeLabel: string;
  uploadedAt: string;
}

interface PortfolioAssetsContextValue {
  profilePhotoUrl: string | null;
  profilePhotoName: string | null;
  setProfilePhoto: (file: File) => void;
  clearProfilePhoto: () => void;
  documents: Record<string, UploadedDocument | null>;
  attachDocument: (docId: string, file: File) => void;
  removeDocument: (docId: string) => void;
}

const PortfolioAssetsContext = createContext<PortfolioAssetsContextValue | undefined>(undefined);

const PHOTO_STORAGE_KEY = 'mmr_profile_photo_preview';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function PortfolioAssetsProvider({ children }: { children: React.ReactNode }) {
  const [profilePhotoUrl, setProfilePhotoUrl] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [profilePhotoName, setProfilePhotoName] = useState<string | null>(null);
  const [documents, setDocuments] = useState<Record<string, UploadedDocument | null>>({});

  const setProfilePhoto = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        setProfilePhotoUrl(result);
        setProfilePhotoName(file.name);
        try {
          window.localStorage.setItem(PHOTO_STORAGE_KEY, result);
        } catch {
          // Image may exceed localStorage quota; remains active in session
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const clearProfilePhoto = () => {
    setProfilePhotoUrl(null);
    setProfilePhotoName(null);
    try {
      window.localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const attachDocument = (docId: string, file: File) => {
    setDocuments((prev) => {
      const existing = prev[docId];
      if (existing) {
        URL.revokeObjectURL(existing.url);
      }
      return {
        ...prev,
        [docId]: {
          name: file.name,
          url: URL.createObjectURL(file),
          sizeLabel: formatBytes(file.size),
          uploadedAt: new Date().toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
        },
      };
    });
  };

  const removeDocument = (docId: string) => {
    setDocuments((prev) => {
      const existing = prev[docId];
      if (existing) {
        URL.revokeObjectURL(existing.url);
      }
      return { ...prev, [docId]: null };
    });
  };

  return (
    <PortfolioAssetsContext.Provider
      value={{
        profilePhotoUrl,
        profilePhotoName,
        setProfilePhoto,
        clearProfilePhoto,
        documents,
        attachDocument,
        removeDocument,
      }}
    >
      {children}
    </PortfolioAssetsContext.Provider>
  );
}

export function usePortfolioAssets() {
  const ctx = useContext(PortfolioAssetsContext);
  if (!ctx) {
    throw new Error('usePortfolioAssets must be used within PortfolioAssetsProvider');
  }
  return ctx;
}
