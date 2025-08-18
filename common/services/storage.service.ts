export interface UploadOptions {
  bucket?: string;
  key: string;
  contentType?: string;
  acl?: 'private' | 'public-read' | 'public-read-write';
  metadata?: Record<string, string>;
}

export interface UploadResult {
  key: string;
  url: string;
  bucket: string;
  etag?: string;
}

export interface ListOptions {
  bucket?: string;
  prefix?: string;
  maxKeys?: number;
  continuationToken?: string;
}

export interface StorageObject {
  key: string;
  size: number;
  lastModified: Date;
  etag: string;
}

export interface ListResult {
  objects: StorageObject[];
  isTruncated: boolean;
  nextContinuationToken?: string;
}

export abstract class StorageService {
  abstract upload(
    file: Buffer | string,
    options: UploadOptions,
  ): Promise<UploadResult>;

  abstract download(key: string, bucket?: string): Promise<Buffer>;

  abstract delete(key: string, bucket?: string): Promise<void>;

  abstract exists(key: string, bucket?: string): Promise<boolean>;

  abstract getSignedUrl(
    key: string,
    expiresIn: number,
    bucket?: string,
  ): Promise<string>;

  abstract list(options: ListOptions): Promise<ListResult>;

  abstract copy(
    sourceKey: string,
    destinationKey: string,
    sourceBucket?: string,
    destinationBucket?: string,
  ): Promise<void>;
}

// Example implementations can be created per project
// e.g., S3StorageService, GCSStorageService, LocalStorageService, etc.