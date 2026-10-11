import { Type, type Static } from "@sinclair/typebox";
import { FacultyStatusSchema } from "../../common";

export const FacultySchema = Type.Object({
  id: Type.String(),
  institutionId: Type.String(),
  createdById: Type.String(),
  name: Type.String(),
  type: Type.String(),
  status: FacultyStatusSchema,
  description: Type.Optional(Type.String()),
  iconKey: Type.Optional(Type.String()),
  colorKey: Type.Optional(Type.String()),
  createdAt: Type.String(),
  updatedAt: Type.String(),
  deletedAt: Type.Optional(Type.String()),
});

export type RetrieveFacultyReply = Static<typeof FacultySchema>;
