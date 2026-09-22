import { type Static, Type } from "@sinclair/typebox";
import { InstitutionSchema } from "../../common";

export const UpdateInstitutionParamSchema = Type.Object({
  institutionId: Type.String(),
});

export type UpdateInstitutionParam = Static<
  typeof UpdateInstitutionParamSchema
>;

export const UpdateInstitutionRequestSchema = Type.Partial(InstitutionSchema, {
  minProperties: 1,
  additionalProperties: false,
});

export type UpdateInstitutionRequest = Static<
  typeof UpdateInstitutionRequestSchema
>;

export const UpdateInstitutionReplySchema = InstitutionSchema;

export type UpdateInstitutionReply = Static<
  typeof UpdateInstitutionReplySchema
>;
