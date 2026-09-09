import { type Static, Type } from "@sinclair/typebox";
import { FacultyStatusSchema } from "../../common";

export const CreateFacultyRequestSchema = Type.Object({
  institutionId: Type.String(),
  createdById: Type.String(),
  type: Type.String(),
  name: Type.String(),
  code: Type.String(),
  status: FacultyStatusSchema,
  description: Type.Optional(Type.String()),
});

export type CreateFacultyRequest = Static<typeof CreateFacultyRequestSchema>;

export const CreateFacultyReplySchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  code: Type.String(),
  type: Type.String(),
  description: Type.Optional(Type.String()),
  institutionId: Type.String(),
});

export type CreateFacultyReply = Static<typeof CreateFacultyReplySchema>;
