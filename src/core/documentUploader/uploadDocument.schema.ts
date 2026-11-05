import { type Static, Type } from "@sinclair/typebox";
import type { Readable } from "node:stream";

/**
 * Lifecycle states exposed for a document upload.
 */
export const DocumentUploadStatusSchema = Type.Union([
  Type.Literal("uploading"),
  Type.Literal("queued"),
  Type.Literal("analysing"),
  Type.Literal("ready"),
]);

/**
 * Current lifecycle state of a document upload.
 */
export type DocumentUploadStatus = Static<typeof DocumentUploadStatusSchema>;

export const UploadDocumentRequestSchema = Type.Object({
  subjectId: Type.Optional(Type.String()),
  bucketName: Type.String(),
  userId: Type.String(),
  folderPath: Type.String(),
  fileName: Type.String(),
  body: Type.Unsafe<Readable>(),
  contentType: Type.String(),
});

export type UploadDocumentRequest = Static<typeof UploadDocumentRequestSchema>;

/**
 * Response schema describing an accepted document and its upload state.
 */

export const UploadDocumentReplySchema = Type.Object({
  objectKey: Type.String(),
  messageId: Type.String(),
  fileSize: Type.String(),
  url: Type.String(),
});

/**
 * API response returned for a document upload.
 */
export type UploadDocumentReply = Static<typeof UploadDocumentReplySchema>;
