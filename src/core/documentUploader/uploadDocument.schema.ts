import { type Static, Type } from "@sinclair/typebox";
import { UserSchema } from "../../common";

/**
 * Lifecycle states exposed for a document upload.
 */
export const DocumentUploadStatusSchema = Type.Union([
  Type.Literal("uploaded"),
  Type.Literal("failed"),
  Type.Literal("Uploading"),
]);

/**
 * Current lifecycle state of a document upload.
 */
export type DocumentUploadStatus = Static<typeof DocumentUploadStatusSchema>;

/**
 * Response schema describing an accepted document and its upload state.
 */
export const UploadDocumentReplySchema = Type.Object({
  documentId: Type.String(),
  objectKey: Type.String(),
  messageId: Type.String(),
  fileSize: Type.String(),
  // Add user schema in craftyverse-types
  user: UserSchema,
});

/**
 * API response returned for a document upload.
 */
export type UploadDocumentReply = Static<typeof UploadDocumentReplySchema>;
