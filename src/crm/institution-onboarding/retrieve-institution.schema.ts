import { Type, type Static } from "@sinclair/typebox";
import { InstitutionSchema } from "../../common";

export const RetrieveInstitutionRequestSchema = Type.Object({
  institutionId: Type.String(),
});

export type RetrieveInstitutionRequest = Static<
  typeof RetrieveInstitutionRequestSchema
>;

export const RetrieveInstitutionReplySchema = InstitutionSchema;

export type RetrieveInstitutionReply = Static<
  typeof RetrieveInstitutionReplySchema
>;
