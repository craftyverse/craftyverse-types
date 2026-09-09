import { type Static, Type } from "@sinclair/typebox";
import {
  InstitutionSchema,
  InstitutionStatusSchema,
  InstitutionTypeSchema,
  LocationReuqestSchema,
} from "../../common";

export const CreateInstitutionRequestSchema = Type.Object({
  name: Type.String(),
  type: InstitutionTypeSchema,
  location: LocationReuqestSchema,
  website: Type.Optional(Type.String()),
  domain: Type.Optional(Type.String()),
  logoAssetId: Type.Optional(Type.String()),
  brandImageAssetId: Type.Optional(Type.String()),
  primaryBrandColor: Type.Optional(Type.String()),
  secondaryBrandColor: Type.Optional(Type.String()),
  status: InstitutionStatusSchema,
});

export type CreateInstitutionRequest = Static<
  typeof CreateInstitutionRequestSchema
>;

export const CreateInstitutionReplySchema = InstitutionSchema;

export type CreateInstitutionReply = Static<
  typeof CreateInstitutionReplySchema
>;
