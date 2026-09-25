import { type Static, Type } from "@sinclair/typebox";
import type { Readable } from "stream";

export const UploadDocumentRequestSchema = Type.Object({
  bucketName: Type.String(),
  userId: Type.String(),
  folderPath: Type.String(),
  fileName: Type.String(),
  body: Type.Unsafe<Readable>(),
  contentType: Type.String(),
});

export type UploadDocumentRequest = Static<typeof UploadDocumentRequestSchema>;

export const UploadDocumentReplySchema = Type.Object({
  objectKey: Type.String(),
  messageId: Type.String(),
  fileSize: Type.String(),
  url: Type.String(),
  bucketName: Type.String(),
});

export type UploadDocumentReply = Static<typeof UploadDocumentReplySchema>;
