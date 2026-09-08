import { type Static, Type } from "@sinclair/typebox";
import { FacultySchema } from "../../common";

export const CreateFacultyRequestSchema = Type.Object({
  name: Type.String(),
  code: Type.Optional(Type.String()),
  description: Type.Optional(Type.String()),
});

export type CreateFacultyRequest = Static<typeof CreateFacultyRequestSchema>;

export const CreateFacultyReplySchema = FacultySchema;

export type CreateFacultyReply = Static<typeof CreateFacultyReplySchema>;
