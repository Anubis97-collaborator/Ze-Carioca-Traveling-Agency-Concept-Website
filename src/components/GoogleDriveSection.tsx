import { ChangeEvent, FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertTriangle,
  ExternalLink,
  Eye,
  FileText,
  FolderOpen,
  LogOut,
  Pencil,
  RefreshCw,
  Save,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  AGENCY_DRIVE_FOLDER_NAME,
  createDriveFile,
  deleteDriveFile,
  DriveAuthError,
  DriveFileItem,
  getOrCreateAgencyFolder,
  listDriveFiles,
  readDriveFileContent,
  renameDriveFile,
  updateDriveFileContent,
} from '../lib/googleDrive';
import { GoogleSignInButton } from './GoogleSignInButton';

export interface ActiveTripSnapshot {
  itineraryTitle: string;
  summaryText: string;
  packingChecklistText: string;
}

interface GoogleDriveSectionProps {
  driveUser: User | null;
  driveToken: string | null;
  needsAuth: boolean;
  isSigningIn: boolean;
  authError: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onSessionExpired: () => void;
  tripSnapshot: ActiveTripSnapshot;
  externalSavedNotice?: string | null;
}

type PendingConfirmation =
  | {
      type: 'delete';
      file: DriveFileItem;
    }
  | {
      type: 'rename';
      file: DriveFileItem;
      nextName: string;
    }
  | {
      type: 'overwrite';
      existingFile: DriveFileItem;
      nextContent: string | Blob;
      mimeType: string;
      actionLabel: string;
    }
  | {
      type: 'edit-save';
      file: DriveFileItem;
      nextContent: string;
    };

function formatFileSize(sizeStr?: string): string {
  if (!sizeStr) return 'Google Workspace';
  const bytes = Number(sizeStr);
  if (Number.isNaN(bytes) || bytes <= 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function humanMimeLabel(mimeType: string): string {
  if (mimeType === 'application/vnd.google-apps.document') return 'Google Doc';
  if (mimeType === 'application/vnd.google-apps.spreadsheet') return 'Google Sheet';
  if (mimeType === 'application/vnd.google-apps.presentation') return 'Google Slides';
  if (mimeType === 'application/pdf') return 'PDF Document';
  if (mimeType === 'application/json') return 'JSON File';
  if (mimeType.startsWith('text/')) return 'Text Note';
  if (mimeType.startsWith('image/')) return 'Image Asset';
  return 'Drive File';
}

function isTextEditableMime(mimeType: string): boolean {
  return (
    mimeType.startsWith('text/') ||
    mimeType === 'application/json' ||
    mimeType === 'application/xml'
  );
}

export function GoogleDriveSection({
  driveUser,
  driveToken,
  needsAuth,
  isSigningIn,
  authError,
  onSignIn,
  onSignOut,
  onSessionExpired,
  tripSnapshot,
  externalSavedNotice,
}: GoogleDriveSectionProps) {
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [agencyFolderId, setAgencyFolderId] = useState<string | null>(null);
  const [scopeFilter, setScopeFilter] = useState<'folder' | 'all'>('folder');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isMutating, setIsMutating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [previewFile, setPreviewFile] = useState<DriveFileItem | null>(null);
  const [previewText, setPreviewText] = useState<string>('');
  const [isEditingPreview, setIsEditingPreview] = useState(false);
  const [editedText, setEditedText] = useState('');
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);

  const [renameTarget, setRenameTarget] = useState<DriveFileItem | null>(null);
  const [renameDraft, setRenameDraft] = useState('');

  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirmation | null>(null);

  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const handleDriveError = useCallback(
    (err: unknown) => {
      if (err instanceof DriveAuthError) {
        onSessionExpired();
        setErrorMessage(err.message);
        return;
      }
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to complete Google Drive request.'
      );
    },
    [onSessionExpired]
  );

  const refreshFiles = useCallback(
    async (explicitFolderId?: string | null) => {
      if (!driveToken) return;
      setIsLoadingFiles(true);
      setErrorMessage(null);
      try {
        let folderIdToUse = explicitFolderId ?? agencyFolderId;
        if (!folderIdToUse) {
          folderIdToUse = await getOrCreateAgencyFolder(driveToken);
          setAgencyFolderId(folderIdToUse);
        }

        const fetched = await listDriveFiles(driveToken, {
          folderId: scopeFilter === 'folder' ? folderIdToUse : null,
          searchTerm,
        });
        setFiles(fetched);
      } catch (err) {
        handleDriveError(err);
      } finally {
        setIsLoadingFiles(false);
      }
    },
    [driveToken, agencyFolderId, scopeFilter, searchTerm, handleDriveError]
  );

  useEffect(() => {
    if (driveToken && !needsAuth) {
      refreshFiles();
    } else {
      setFiles([]);
      setPreviewFile(null);
    }
  }, [driveToken, needsAuth, scopeFilter, refreshFiles]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    refreshFiles();
  };

  const ensureFolderId = async (): Promise<string> => {
    if (!driveToken) {
      throw new DriveAuthError();
    }
    if (agencyFolderId) return agencyFolderId;
    const id = await getOrCreateAgencyFolder(driveToken);
    setAgencyFolderId(id);
    return id;
  };

  const handleSaveTextDocument = async (
    fileName: string,
    content: string,
    actionLabel: string
  ) => {
    if (!driveToken) return;
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const folderId = await ensureFolderId();
      const existingInFolder = await listDriveFiles(driveToken, {
        folderId,
        searchTerm: fileName,
      });
      const exactMatch = existingInFolder.find((f) => f.name === fileName);

      if (exactMatch) {
        setPendingConfirm({
          type: 'overwrite',
          existingFile: exactMatch,
          nextContent: content,
          mimeType: 'text/plain',
          actionLabel,
        });
        return;
      }

      setIsMutating(true);
      const created = await createDriveFile(driveToken, {
        name: fileName,
        content,
        mimeType: 'text/plain',
        folderId,
      });
      setStatusMessage(`Saved "${created.name}" to ${AGENCY_DRIVE_FOLDER_NAME} in Google Drive.`);
      await refreshFiles(folderId);
    } catch (err) {
      handleDriveError(err);
    } finally {
      setIsMutating(false);
    }
  };

  const handleUploadChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    e.target.value = '';
    if (!selected || !driveToken) return;

    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const folderId = await ensureFolderId();
      const existing = await listDriveFiles(driveToken, {
        folderId,
        searchTerm: selected.name,
      });
      const exactMatch = existing.find((f) => f.name === selected.name);
      const mimeType = selected.type || 'application/octet-stream';

      if (exactMatch) {
        setPendingConfirm({
          type: 'overwrite',
          existingFile: exactMatch,
          nextContent: selected,
          mimeType,
          actionLabel: `Upload and replace "${selected.name}"`,
        });
        return;
      }

      setIsMutating(true);
      const created = await createDriveFile(driveToken, {
        name: selected.name,
        content: selected,
        mimeType,
        folderId,
      });
      setStatusMessage(`Uploaded "${created.name}" to Google Drive.`);
      await refreshFiles(folderId);
    } catch (err) {
      handleDriveError(err);
    } finally {
      setIsMutating(false);
    }
  };

  const handlePreviewFile = async (file: DriveFileItem) => {
    if (!driveToken) return;
    setPreviewFile(file);
    setIsEditingPreview(false);
    setErrorMessage(null);

    const canExportOrRead =
      isTextEditableMime(file.mimeType) ||
      file.mimeType === 'application/vnd.google-apps.document' ||
      file.mimeType === 'application/vnd.google-apps.spreadsheet' ||
      file.mimeType === 'application/vnd.google-apps.presentation';

    if (!canExportOrRead) {
      setPreviewText(
        `Preview unavailable for ${humanMimeLabel(file.mimeType)} (${formatFileSize(
          file.size
        )}). Use "Open in Drive" to view the file in Google Drive.`
      );
      return;
    }

    setIsLoadingPreview(true);
    try {
      const text = await readDriveFileContent(driveToken, file);
      setPreviewText(text);
      setEditedText(text);
    } catch (err) {
      handleDriveError(err);
    } finally {
      setIsLoadingPreview(false);
    }
  };

  const executeConfirmedAction = async () => {
    if (!pendingConfirm || !driveToken) return;
    const action = pendingConfirm;
    setPendingConfirm(null);
    setIsMutating(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      if (action.type === 'delete') {
        await deleteDriveFile(driveToken, action.file.id);
        setStatusMessage(`Deleted "${action.file.name}" from Google Drive.`);
        if (previewFile?.id === action.file.id) {
          setPreviewFile(null);
        }
      } else if (action.type === 'rename') {
        const updated = await renameDriveFile(
          driveToken,
          action.file.id,
          action.nextName
        );
        setStatusMessage(`Renamed file to "${updated.name}".`);
        if (previewFile?.id === updated.id) {
          setPreviewFile(updated);
        }
      } else if (action.type === 'overwrite') {
        const updated = await updateDriveFileContent(
          driveToken,
          action.existingFile.id,
          {
            name: action.existingFile.name,
            content: action.nextContent,
            mimeType: action.mimeType,
          }
        );
        setStatusMessage(`Updated existing Drive file "${updated.name}".`);
        if (previewFile?.id === updated.id && typeof action.nextContent === 'string') {
          setPreviewFile(updated);
          setPreviewText(action.nextContent);
          setEditedText(action.nextContent);
        }
      } else if (action.type === 'edit-save') {
        const updated = await updateDriveFileContent(driveToken, action.file.id, {
          name: action.file.name,
          content: action.nextContent,
          mimeType: action.file.mimeType || 'text/plain',
        });
        setStatusMessage(`Saved changes to "${updated.name}" in Google Drive.`);
        setPreviewFile(updated);
        setPreviewText(action.nextContent);
        setIsEditingPreview(false);
      }

      await refreshFiles();
    } catch (err) {
      handleDriveError(err);
    } finally {
      setIsMutating(false);
    }
  };

  const openRenameDialog = (file: DriveFileItem) => {
    setRenameTarget(file);
    setRenameDraft(file.name);
  };

  const submitRenameDraft = (e: FormEvent) => {
    e.preventDefault();
    if (!renameTarget) return;
    const trimmed = renameDraft.trim();
    if (!trimmed || trimmed === renameTarget.name) {
      setRenameTarget(null);
      return;
    }
    const targetFile = renameTarget;
    setRenameTarget(null);
    setPendingConfirm({
      type: 'rename',
      file: targetFile,
      nextName: trimmed,
    });
  };

  const isAuthenticated = Boolean(driveToken && !needsAuth);

  return (
    <section
      id="drive-vault"
      className="py-16 md:py-20 bg-white border-t-[1.5px] border-[#1B2B20]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#164E36] mb-2">
              08 · Google Drive Travel Vault
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#1B2B20] tracking-[-0.02em] leading-[0.98] [text-wrap:balance]">
              Save itineraries, packing lists &amp; tickets to Google Drive
            </h2>
            <p className="mt-2.5 text-sm md:text-base text-[#425246] leading-relaxed">
              Back up your Rio and Mexico itinerary drafts, Duckburg departure checklists, or passport documents in a dedicated{' '}
              <strong className="font-semibold text-[#1B2B20]">
                {AGENCY_DRIVE_FOLDER_NAME}
              </strong>{' '}
              folder in your Google Drive.
            </p>
          </div>

          {isAuthenticated && driveUser && (
            <div className="flex flex-wrap items-center gap-3 bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] px-4 py-3">
              <div className="text-xs">
                <p className="font-semibold text-[#1B2B20]">
                  {driveUser.displayName || 'Google Account Connected'}
                </p>
                <p className="font-mono text-[11px] text-[#425246]">{driveUser.email}</p>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-white hover:bg-[#EFE9DB] border border-[#1B2B20] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          )}
        </div>

        {(authError || errorMessage) && (
          <div
            role="alert"
            className="mb-6 p-4 bg-[#FAF7F0] border-[1.5px] border-[#B84724] text-sm text-[#B84724] flex items-start justify-between gap-4"
          >
            <span className="font-medium">{authError || errorMessage}</span>
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              aria-label="Dismiss error"
              className="p-1 text-[#B84724] hover:bg-[#EFE9DB] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {(statusMessage || externalSavedNotice) && (
          <div
            role="status"
            className="mb-6 p-4 bg-[#EFE9DB] border-[1.5px] border-[#164E36] text-sm text-[#164E36] flex items-start justify-between gap-4"
          >
            <span className="font-medium">{statusMessage || externalSavedNotice}</span>
            {statusMessage && (
              <button
                type="button"
                onClick={() => setStatusMessage(null)}
                aria-label="Dismiss notice"
                className="p-1 text-[#164E36] hover:bg-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {!isAuthenticated ? (
          <div className="bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] p-5 sm:p-8 md:p-10 grid lg:grid-cols-12 gap-6 md:gap-8 items-center">
            <div className="lg:col-span-8 min-w-0">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#164E36] uppercase tracking-[0.14em] mb-2">
                <FolderOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                Personal Travel Folder Sync
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20]">
                Sign in with Google to access your travel files
              </h3>
              <p className="mt-2.5 text-sm text-[#425246] leading-relaxed max-w-2xl">
                Connect your Google account with permission to export your current{' '}
                <strong className="font-semibold text-[#1B2B20]">
                  {tripSnapshot.itineraryTitle}
                </strong>{' '}
                summary, save your checked Duckburg packing list, and view, edit, rename, or organize travel documents stored in Google Drive.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <GoogleSignInButton onClick={onSignIn} isLoading={isSigningIn} />
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Quick-Export & Upload Actions */}
            <div className="bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] p-4 sm:p-5 md:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#164E36]">
                  Ready to archive in &ldquo;{AGENCY_DRIVE_FOLDER_NAME}&rdquo;
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1B2B20] break-words">
                  Active Trip: {tripSnapshot.itineraryTitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                <button
                  type="button"
                  disabled={isMutating}
                  onClick={() =>
                    handleSaveTextDocument(
                      'ze-carioca-itinerary.txt',
                      tripSnapshot.summaryText,
                      'Overwrite existing itinerary summary'
                    )
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#F8F5EE] bg-[#164E36] hover:bg-[#103A28] border border-[#1B2B20] disabled:opacity-60 transition-colors whitespace-normal sm:whitespace-nowrap cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Save Active Itinerary
                </button>

                <button
                  type="button"
                  disabled={isMutating}
                  onClick={() =>
                    handleSaveTextDocument(
                      'duckburg-packing-checklist.txt',
                      tripSnapshot.packingChecklistText,
                      'Overwrite existing Duckburg packing checklist'
                    )
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-white hover:bg-[#EFE9DB] disabled:opacity-60 border border-[#1B2B20] transition-colors whitespace-normal sm:whitespace-nowrap cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Save Packing Checklist
                </button>

                <input
                  ref={uploadInputRef}
                  type="file"
                  onChange={handleUploadChange}
                  className="hidden"
                  aria-label="Upload file to Google Drive"
                />
                <button
                  type="button"
                  disabled={isMutating}
                  onClick={() => uploadInputRef.current?.click()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#F8F5EE] bg-[#1B2B20] hover:bg-[#164E36] border border-[#1B2B20] disabled:opacity-60 transition-colors whitespace-normal sm:whitespace-nowrap cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Upload Ticket / File
                </button>
              </div>
            </div>

            {/* Drive Browser + File Preview Split */}
            <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-start">
              <div className="lg:col-span-7 bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] p-4 sm:p-5 md:p-6 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-[1.5px] border-[#1B2B20]">
                  <div
                    role="group"
                    aria-label="Filter Drive view"
                    className="flex flex-wrap items-center gap-1.5 self-start"
                  >
                    <button
                      type="button"
                      onClick={() => setScopeFilter('folder')}
                      className={`px-3 py-2 min-h-[38px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border border-[#1B2B20] transition-colors whitespace-nowrap cursor-pointer ${
                        scopeFilter === 'folder'
                          ? 'bg-[#164E36] text-[#F8F5EE]'
                          : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
                      }`}
                    >
                      Travel Folder
                    </button>
                    <button
                      type="button"
                      onClick={() => setScopeFilter('all')}
                      className={`px-3 py-2 min-h-[38px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border border-[#1B2B20] transition-colors whitespace-nowrap cursor-pointer ${
                        scopeFilter === 'all'
                          ? 'bg-[#164E36] text-[#F8F5EE]'
                          : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
                      }`}
                    >
                      All Google Drive
                    </button>
                  </div>

                  <form onSubmit={handleSearchSubmit} className="flex flex-wrap min-[380px]:flex-nowrap items-center gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 min-w-[150px] sm:w-56">
                      <Search
                        className="w-3.5 h-3.5 text-[#425246] absolute left-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search Drive files..."
                        aria-label="Search Drive files"
                        className="w-full min-h-[40px] pl-8 pr-3 py-1.5 text-xs text-[#1B2B20] bg-white border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isLoadingFiles}
                      aria-label="Refresh Drive files"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-white hover:bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] transition-colors cursor-pointer shrink-0"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${isLoadingFiles ? 'animate-spin' : ''}`}
                        aria-hidden="true"
                      />
                      Sync
                    </button>
                  </form>
                </div>

                {isLoadingFiles ? (
                  <p className="py-12 text-center font-mono text-xs text-[#425246]">
                    Loading files from Google Drive...
                  </p>
                ) : files.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="text-sm font-semibold text-[#1B2B20]">
                      No files found in this view yet.
                    </p>
                    <p className="mt-1 text-xs text-[#425246]">
                      Use &ldquo;Save Active Itinerary&rdquo; above or switch to &ldquo;All Google Drive&rdquo; to browse your existing files.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#1B2B20]/15">
                    {files.map((file) => {
                      const isPreviewing = previewFile?.id === file.id;
                      return (
                        <li
                          key={file.id}
                          className={`py-3.5 px-2 -mx-2 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            isPreviewing ? 'bg-white border-l-2 border-[#164E36]' : ''
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1B2B20] truncate">
                              {file.name}
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] text-[#425246] tabular-nums">
                              {humanMimeLabel(file.mimeType)} · {formatFileSize(file.size)} ·{' '}
                              {formatDate(file.modifiedTime)}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handlePreviewFile(file)}
                              className="inline-flex items-center gap-1 min-h-[38px] px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase text-[#1B2B20] bg-white hover:bg-[#EFE9DB] border border-[#1B2B20] transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              View
                            </button>
                            <button
                              type="button"
                              onClick={() => openRenameDialog(file)}
                              aria-label={`Rename ${file.name}`}
                              className="min-w-[38px] min-h-[38px] p-2 flex items-center justify-center text-[#425246] hover:text-[#1B2B20] hover:bg-white border border-transparent hover:border-[#1B2B20] transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            {file.webViewLink && (
                              <a
                                href={file.webViewLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${file.name} in Google Drive`}
                                className="min-w-[38px] min-h-[38px] p-2 flex items-center justify-center text-[#425246] hover:text-[#164E36] hover:bg-white border border-transparent hover:border-[#1B2B20] transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => setPendingConfirm({ type: 'delete', file })}
                              aria-label={`Delete ${file.name}`}
                              className="min-w-[38px] min-h-[38px] p-2 flex items-center justify-center text-[#425246] hover:text-[#B84724] hover:bg-white border border-transparent hover:border-[#B84724] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Preview / Inline Editor Pane */}
              <div className="lg:col-span-5 bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] p-4 sm:p-5 md:p-6 min-w-0">
                {previewFile ? (
                  <div>
                    <div className="flex items-start justify-between gap-3 pb-4 border-b-[1.5px] border-[#1B2B20]">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] font-bold text-[#164E36] uppercase tracking-[0.12em]">
                          {humanMimeLabel(previewFile.mimeType)}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-[#1B2B20] truncate">
                          {previewFile.name}
                        </h3>
                      </div>
                      {isTextEditableMime(previewFile.mimeType) && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsEditingPreview((prev) => !prev);
                            setEditedText(previewText);
                          }}
                          className="px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[#1B2B20] bg-white hover:bg-[#FAF7F0] border border-[#1B2B20] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {isEditingPreview ? 'Cancel Edit' : 'Edit Content'}
                        </button>
                      )}
                    </div>

                    {isLoadingPreview ? (
                      <p className="py-10 text-center font-mono text-xs text-[#425246]">
                        Reading file from Google Drive...
                      </p>
                    ) : isEditingPreview ? (
                      <div className="mt-4 space-y-3">
                        <textarea
                          rows={12}
                          value={editedText}
                          onChange={(e) => setEditedText(e.target.value)}
                          className="w-full p-3 font-mono text-xs text-[#1B2B20] bg-white border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36]"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setPendingConfirm({
                                type: 'edit-save',
                                file: previewFile,
                                nextContent: editedText,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#F8F5EE] bg-[#164E36] hover:bg-[#103A28] border border-[#1B2B20] transition-colors cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" aria-hidden="true" />
                            Save Changes to Drive
                          </button>
                        </div>
                      </div>
                    ) : (
                      <pre className="mt-4 p-4 bg-white border-[1.5px] border-[#1B2B20] font-mono text-xs text-[#1B2B20] whitespace-pre-wrap break-words max-h-[380px] overflow-y-auto leading-relaxed">
                        {previewText}
                      </pre>
                    )}
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <FileText
                      className="w-8 h-8 text-[#425246] mx-auto mb-3"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-semibold text-[#1B2B20]">
                      Select any file to preview
                    </p>
                    <p className="mt-1 text-xs text-[#425246] max-w-xs mx-auto">
                      View itinerary drafts, Google Docs, Google Sheets, or edit your saved text travel notes directly.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Rename Input Modal (Leads into explicit Confirm Modal) */}
      {renameTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rename-modal-title"
          className="fixed inset-0 z-50 bg-[#1B2B20]/65 flex items-center justify-center p-4"
        >
          <form
            onSubmit={submitRenameDraft}
            className="w-full max-w-md bg-[#F8F5EE] border-2 border-[#1B2B20] p-6"
          >
            <h3
              id="rename-modal-title"
              className="font-display text-2xl font-bold text-[#1B2B20]"
            >
              Rename Google Drive File
            </h3>
            <p className="mt-1.5 text-xs text-[#425246]">
              Current name: <strong className="text-[#1B2B20]">{renameTarget.name}</strong>
            </p>
            <input
              type="text"
              value={renameDraft}
              onChange={(e) => setRenameDraft(e.target.value)}
              autoFocus
              className="mt-4 w-full min-h-[42px] px-3.5 py-2 text-sm text-[#1B2B20] bg-white border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36]"
            />
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRenameTarget(null)}
                className="px-4 py-2 font-mono text-[11px] font-bold uppercase text-[#1B2B20] bg-white hover:bg-[#EFE9DB] border border-[#1B2B20] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 font-mono text-[11px] font-bold uppercase text-[#F8F5EE] bg-[#164E36] hover:bg-[#103A28] border border-[#1B2B20] cursor-pointer"
              >
                Review Rename
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Explicit Confirmation Modal for ALL Destructive / Mutating Drive Operations */}
      {pendingConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-drive-action-title"
          className="fixed inset-0 z-50 bg-[#1B2B20]/70 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-[#F8F5EE] border-2 border-[#1B2B20] p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className={`w-6 h-6 shrink-0 mt-0.5 ${
                  pendingConfirm.type === 'delete'
                    ? 'text-[#B84724]'
                    : 'text-[#164E36]'
                }`}
                aria-hidden="true"
              />
              <div>
                <h3
                  id="confirm-drive-action-title"
                  className="font-display text-2xl font-bold text-[#1B2B20]"
                >
                  {pendingConfirm.type === 'delete' &&
                    `Delete "${pendingConfirm.file.name}" from Google Drive?`}
                  {pendingConfirm.type === 'rename' &&
                    `Rename "${pendingConfirm.file.name}" in Google Drive?`}
                  {pendingConfirm.type === 'overwrite' &&
                    `Overwrite "${pendingConfirm.existingFile.name}" in Google Drive?`}
                  {pendingConfirm.type === 'edit-save' &&
                    `Update contents of "${pendingConfirm.file.name}"?`}
                </h3>
                <p className="mt-2 text-sm text-[#425246] leading-relaxed">
                  {pendingConfirm.type === 'delete' &&
                    'This will permanently remove the file from your Google Drive and cannot be undone.'}
                  {pendingConfirm.type === 'rename' &&
                    `The Drive file "${pendingConfirm.file.name}" will be renamed to "${pendingConfirm.nextName}".`}
                  {pendingConfirm.type === 'overwrite' &&
                    `A file named "${pendingConfirm.existingFile.name}" already exists in ${AGENCY_DRIVE_FOLDER_NAME}. Confirming will replace its existing content in Google Drive.`}
                  {pendingConfirm.type === 'edit-save' &&
                    `Your edited notes will overwrite the stored content of "${pendingConfirm.file.name}" in your Google Drive.`}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPendingConfirm(null)}
                className="px-4 py-2 font-mono text-[11px] font-bold uppercase text-[#1B2B20] bg-white hover:bg-[#EFE9DB] border border-[#1B2B20] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isMutating}
                onClick={executeConfirmedAction}
                className={`px-4 py-2 font-mono text-[11px] font-bold uppercase text-[#F8F5EE] border border-[#1B2B20] transition-colors cursor-pointer ${
                  pendingConfirm.type === 'delete'
                    ? 'bg-[#B84724] hover:bg-[#99391B]'
                    : 'bg-[#164E36] hover:bg-[#103A28]'
                }`}
              >
                {pendingConfirm.type === 'delete' ? 'Confirm Delete' : 'Confirm Update'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
