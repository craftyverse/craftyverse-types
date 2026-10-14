import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";
import { SubjectSchema } from "./subject.schema";
import { UserSchema } from "./user.schema";
import { TimestampSchema } from "./timestamp.schema";

export const ResourceVisibilitySchema = Type.Union([
  Type.Literal("public"),
  Type.Literal("private"),
]);

export type ResourceVisibility = Static<typeof ResourceVisibilitySchema>;

export const ResourceSchema = Type.Object({
  id: Type.String(),
  subjectId: Type.String(),
  ownerUserId: Type.String(),
  subject: Type.Optional(SubjectSchema),
  ownerUser: Type.Optional(UserSchema),
  title: Type.String({ maxLength: 256, pattern: "[^ ]" }),
  description: Type.Optional(NullableStringSchema),
  // These values are free-form strings in the model, pending domain enums.
  resourceType: Type.String({ maxLength: 50 }),
  visibility: ResourceVisibilitySchema,
  status: Type.String({ maxLength: 20 }),
  storageKey: Type.Optional(NullableStringSchema),
  originalFilename: Type.Optional(NullableStringSchema),
  mimeType: Type.Optional(NullableStringSchema),
  // PostgreSQL bigint values must remain strings to preserve precision.
  sizeBytes: Type.Optional(
    Type.Union([Type.String({ pattern: "^[0-9]+$" }), Type.Null()]),
  ),
  sourceUrl: Type.Optional(NullableStringSchema),
  contentHash: Type.Optional(NullableStringSchema),
  processingStatus: Type.String({ maxLength: 20 }),
  processingGeneration: Type.Integer({ minimum: 0 }),
  processedAt: Type.Optional(NullableStringSchema),
  metadata: Type.Optional(
    Type.Union([Type.Record(Type.String(), Type.Unknown()), Type.Null()]),
  ),
  TimestampSchema,
});

export type Resource = Static<typeof ResourceSchema>;
