import { type Static, Type } from "@sinclair/typebox";
import { InstitutionSchema } from "../../common";

export const RetrieveInstitutionParamSchema = Type.Object({
  institutionId: Type.String(),
});

export type RetrieveInstitutionParam = Static<
  typeof RetrieveInstitutionParamSchema
>;

export const RetrieveInstitutionReplySchema = InstitutionSchema;

export type RetrieveInstitutionReply = Static<
  typeof RetrieveInstitutionReplySchema
>;
