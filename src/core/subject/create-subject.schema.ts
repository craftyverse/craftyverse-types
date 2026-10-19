import { Type, type Static } from "@sinclair/typebox";
import { SubjectSchema } from "../../common";

export const CreateSubjectRequestSchema = Type.Object({
  code: Type.String(),
  name: Type.String(),
  description: Type.Optional(Type.String()),
  type: Type.String(),
  status: Type.String(),
  institutionId: Type.String({ format: "uuid" }),
  createdById: Type.String({ format: "uuid" }),
  owningFacultyId: Type.String({ format: "uuid" }),
});

export type CreateSubjectRequest = Static<typeof CreateSubjectRequestSchema>;

export const CreateSubjectReplySchema = Type.Object({
  message: Type.String(),
});

export type CreateSubjectReply = Static<typeof CreateSubjectReplySchema>;
