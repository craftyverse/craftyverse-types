import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";
import { LocationSchema } from "./location.schema";

export const InstitutionTypeSchema = Type.Union([
  Type.Literal("school"),
  Type.Literal("university"),
  Type.Literal("vocational"),
  Type.Literal("corporate"),
  Type.Literal("orhter"),
]);

export type InstitutionType = Static<typeof InstitutionTypeSchema>;

export const InstitutionSchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  type: InstitutionTypeSchema,
  location: LocationSchema,
  website: Type.Optional(Type.String()),
  domain: Type.Optional(Type.String()),
  logoAssetId: Type.Optional(Type.String()),
  brandImageAssetId: Type.Optional(Type.String()),
  primaryBrandColor: Type.Optional(Type.String()),
  secondaryBrandColor: Type.Optional(Type.String()),
  status: Type.String(),
  createdAt: Type.String(),
  updatedAt: Type.String(),
  deletedAt: NullableStringSchema,
});

export type Institution = Static<typeof InstitutionSchema>;
