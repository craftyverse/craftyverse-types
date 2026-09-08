import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";

export const FacultySchema = Type.Object({
  id: Type.String(),
  institutionId: Type.String(),
  createdBy: Type.String(),
  type: Type.String(),
  name: Type.String(),
  code: Type.String(),
  description: Type.String(),
  status: Type.String(),
  createdAt: Type.String(),
  updatedAt: Type.String(),
  deletedAt: NullableStringSchema,
});

export type Faculty = Static<typeof FacultySchema>;
