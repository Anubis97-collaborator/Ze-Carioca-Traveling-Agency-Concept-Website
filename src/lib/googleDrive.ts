export const AGENCY_DRIVE_FOLDER_NAME = 'Ze Carioca Itineraries';

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
  parents?: string[];
}

export class DriveAuthError extends Error {
  constructor(message = 'Your Google Drive session expired. Please sign in again.') {
    super(message);
    this.name = 'DriveAuthError';
  }
}

function escapeDriveQueryValue(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

async function handleDriveResponse(res: Response): Promise<Response> {
  if (res.status === 401) {
    throw new DriveAuthError();
  }
  if (!res.ok) {
    let message = `Google Drive request failed (${res.status}).`;
    try {
      const errData = await res.json();
      if (errData?.error?.message) {
        message = errData.error.message;
      }
    } catch {
      // Ignore JSON parsing failure
    }
    throw new Error(message);
  }
  return res;
}

export async function getOrCreateAgencyFolder(accessToken: string): Promise<string> {
  const folderQuery = `name = '${escapeDriveQueryValue(
    AGENCY_DRIVE_FOLDER_NAME
  )}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`;

  const searchUrl = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(
    folderQuery
  )}&fields=files(id,name)&pageSize=1`;

  const searchRes = await handleDriveResponse(
    await fetch(searchUrl, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
  );
  const searchData = await searchRes.json();
  if (Array.isArray(searchData.files) && searchData.files.length > 0) {
    return searchData.files[0].id as string;
  }

  const createRes = await handleDriveResponse(
    await fetch('https://www.googleapis.com/drive/v3/files?fields=id,name', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: AGENCY_DRIVE_FOLDER_NAME,
        mimeType: 'application/vnd.google-apps.folder',
      }),
    })
  );
  const created = await createRes.json();
  return created.id as string;
}

export async function listDriveFiles(
  accessToken: string,
  options?: {
    searchTerm?: string;
    folderId?: string | null;
    pageSize?: number;
  }
): Promise<DriveFileItem[]> {
  const clauses: string[] = [
    'trashed = false',
    "mimeType != 'application/vnd.google-apps.folder'",
  ];

  if (options?.folderId) {
    clauses.push(`'${escapeDriveQueryValue(options.folderId)}' in parents`);
  }

  if (options?.searchTerm?.trim()) {
    clauses.push(`name contains '${escapeDriveQueryValue(options.searchTerm.trim())}'`);
  }

  const q = clauses.join(' and ');
  const pageSize = options?.pageSize ?? 24;

  const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(
    q
  )}&orderBy=modifiedTime desc&pageSize=${pageSize}&fields=files(id,name,mimeType,modifiedTime,size,webViewLink,parents)`;

  const res = await handleDriveResponse(
    await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
  );
  const data = await res.json();
  return (data.files as DriveFileItem[]) || [];
}

function buildMultipartBody(
  metadata: Record<string, unknown>,
  content: string | Blob,
  mimeType: string,
  boundary: string
): Blob {
  const delimiter = `--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;
  const metadataPart =
    delimiter +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    JSON.stringify(metadata) +
    '\r\n';
  const mediaHeader = delimiter + `Content-Type: ${mimeType}\r\n\r\n`;

  return new Blob([metadataPart, mediaHeader, content, closeDelimiter], {
    type: `multipart/related; boundary=${boundary}`,
  });
}

export async function createDriveFile(
  accessToken: string,
  params: {
    name: string;
    content: string | Blob;
    mimeType?: string;
    folderId?: string;
  }
): Promise<DriveFileItem> {
  const boundary = `ze_carioca_${Date.now()}`;
  const mimeType = params.mimeType || 'text/plain';
  const metadata: Record<string, unknown> = {
    name: params.name,
    mimeType,
  };
  if (params.folderId) {
    metadata.parents = [params.folderId];
  }

  const body = buildMultipartBody(metadata, params.content, mimeType, boundary);

  const res = await handleDriveResponse(
    await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink,parents',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': `multipart/related; boundary=${boundary}`,
        },
        body,
      }
    )
  );

  return (await res.json()) as DriveFileItem;
}

export async function updateDriveFileContent(
  accessToken: string,
  fileId: string,
  params: {
    name?: string;
    content: string | Blob;
    mimeType?: string;
  }
): Promise<DriveFileItem> {
  const boundary = `ze_carioca_patch_${Date.now()}`;
  const mimeType = params.mimeType || 'text/plain';
  const metadata: Record<string, unknown> = {};
  if (params.name) {
    metadata.name = params.name;
  }

  const body = buildMultipartBody(metadata, params.content, mimeType, boundary);

  const res = await handleDriveResponse(
    await fetch(
      `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(
        fileId
      )}?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink,parents`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': `multipart/related; boundary=${boundary}`,
        },
        body,
      }
    )
  );

  return (await res.json()) as DriveFileItem;
}

export async function renameDriveFile(
  accessToken: string,
  fileId: string,
  newName: string
): Promise<DriveFileItem> {
  const res = await handleDriveResponse(
    await fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(
        fileId
      )}?fields=id,name,mimeType,modifiedTime,size,webViewLink,parents`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newName }),
      }
    )
  );

  return (await res.json()) as DriveFileItem;
}

export async function deleteDriveFile(
  accessToken: string,
  fileId: string
): Promise<void> {
  await handleDriveResponse(
    await fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    )
  );
}

export async function readDriveFileContent(
  accessToken: string,
  file: DriveFileItem
): Promise<string> {
  let url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(
    file.id
  )}?alt=media`;

  if (file.mimeType === 'application/vnd.google-apps.document') {
    url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(
      file.id
    )}/export?mimeType=text/plain`;
  } else if (file.mimeType === 'application/vnd.google-apps.spreadsheet') {
    url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(
      file.id
    )}/export?mimeType=text/csv`;
  } else if (file.mimeType === 'application/vnd.google-apps.presentation') {
    url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(
      file.id
    )}/export?mimeType=text/plain`;
  }

  const res = await handleDriveResponse(
    await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
  );

  return res.text();
}
