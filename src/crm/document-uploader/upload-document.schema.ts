import { type Static, Type } from "@sinclair/typebox";

export const UploadDocumentReplySchema = Type.Object({
  objectKey: Type.String(),
  messageId: Type.String(),
  fileSize: Type.String(),
  url: Type.String(),
});

export type UploadDocumentReply = Static<typeof UploadDocumentReplySchema>;
