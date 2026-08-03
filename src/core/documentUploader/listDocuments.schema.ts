import { type Static, Type } from "@sinclair/typebox";
import { UserSchema } from "../../common";

export const ListDocumentsRequestSchema = Type.Object({
  prefix: Type.Optional(Type.String()),
  userEmail: Type.String(),
  delimiter: Type.Optional(Type.String()),
});

export type ListDocumentsRequest = Static<typeof ListDocumentsRequestSchema>;

export const ListedDocumentSchema = Type.Object({
  objectKey: Type.String(),
  fileType: Type.String(),
  size: Type.Integer({ minimum: 0 }),
  lastModified: Type.Optional(Type.String({ format: "date-time" })),
  eTag: Type.Optional(Type.String()),
  fileName: Type.String(),
});

export type ListedDocument = Static<typeof ListedDocumentSchema>;

export const ListDocumentsReplySchema = Type.Object({
  user: UserSchema,
  documents: Type.Array(ListedDocumentSchema),
});

export type ListDocumentsReply = Static<typeof ListDocumentsReplySchema>;
