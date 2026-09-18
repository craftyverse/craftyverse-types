import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";
import { LocationSchema } from "./location.schema";

export const InstitutionTypeSchema = Type.Union([
  Type.Literal("school"),
  Type.Literal("university"),
  Type.Literal("vocational"),
  Type.Literal("corporate"),
  Type.Literal("other"),
]);

export type InstitutionType = Static<typeof InstitutionTypeSchema>;

export const InstitutionStatusSchema = Type.Union([
  Type.Literal("draft"),
  Type.Literal("approved"),
  Type.Literal("rejected"),
  Type.Literal("cancelled"),
  Type.Literal("pending_review"),
  Type.Literal("active"),
  Type.Literal("faculty_setup_required"),
]);

export type InstitutionStatus = Static<typeof InstitutionStatusSchema>;

export const InstitutionSchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  type: InstitutionTypeSchema,
  location: LocationSchema,
  facultyCount: Type.Integer(),
  website: Type.Optional(Type.String()),
  domain: Type.Optional(Type.String()),
  logoAssetId: Type.Optional(Type.String()),
  brandImageAssetId: Type.Optional(Type.String()),
  primaryBrandColor: Type.Optional(Type.String()),
  secondaryBrandColor: Type.Optional(Type.String()),
  status: InstitutionStatusSchema,
  createdAt: Type.String(),
  updatedAt: Type.String(),
  deletedAt: NullableStringSchema,
});

export type Institution = Static<typeof InstitutionSchema>;
