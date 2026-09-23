import { type Static, Type } from "@sinclair/typebox";
import { CurrentUserSchema } from "../common";

export const UploadDocumentReplySchema = Type.Object({
  objectKey: Type.String(),
  messageId: Type.String(),
  fileSize: Type.String(),
  user: CurrentUserSchema,
});

export type UploadDocumentReply = Static<typeof UploadDocumentReplySchema>;
