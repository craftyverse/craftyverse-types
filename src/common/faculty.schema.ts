import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";
import { InstitutionSchema } from "./institution.schema";
import { UserSchema } from "./user.schema";

export const FacultySchema = Type.Object({
  id: Type.String(),
  institution: InstitutionSchema,
  createdBy: UserSchema,
  type: Type.String(),
  name: Type.String(),
  code: Type.String(),
  description: Type.Optional(Type.String()),
  status: Type.String(),
  createdAt: Type.String(),
  updatedAt: Type.String(),
  deletedAt: NullableStringSchema,
});

export type Faculty = Static<typeof FacultySchema>;
