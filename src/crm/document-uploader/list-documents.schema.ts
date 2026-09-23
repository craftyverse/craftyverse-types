import { type Static, Type } from "@sinclair/typebox";
import { ListedDocumentSchema } from "../../core/documentUploader/listDocuments.schema";
import { CurrentUserSchema } from "../common";

export const ListDocumentsReplySchema = Type.Object({
  user: CurrentUserSchema,
  documents: Type.Array(ListedDocumentSchema),
});

export type ListDocumentsReply = Static<typeof ListDocumentsReplySchema>;
