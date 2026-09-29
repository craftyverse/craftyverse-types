import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";
import { InstitutionSchema } from "./institution.schema";
import { UserSchema } from "./user.schema";

export const FacultyStatusSchema = Type.Union([
  Type.Literal("draft"),
  Type.Literal("approved"),
  Type.Literal("rejected"),
  Type.Literal("cancelled"),
  Type.Literal("pending_review"),
  Type.Literal("active"),
]);

export type FacultyStatus = Static<typeof FacultyStatusSchema>;

export const FacultySchema = Type.Object({
  id: Type.String(),
  institution: InstitutionSchema,
  createdBy: UserSchema,
  type: Type.String(),
  name: Type.String(),
  code: Type.String(),
  description: Type.Optional(Type.String()),
  status: FacultyStatusSchema,
  resourceCount: Type.Optional(Type.Number()),
  subjectCount: Type.Optional(Type.Number()),
  createdAt: Type.String(),
  updatedAt: Type.String(),
  deletedAt: NullableStringSchema,
});

export type Faculty = Static<typeof FacultySchema>;
