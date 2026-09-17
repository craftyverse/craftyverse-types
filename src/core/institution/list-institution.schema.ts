import { type Static, Type } from "@sinclair/typebox";
import { InstitutionSchema } from "../../common";
import {
  PaginationQueryStringSchema,
  PaginationSchema,
} from "../../common/pagination.schema";

export const ListInstitutionQueryStringSchema = PaginationQueryStringSchema;

export type ListInstitutionQueryString = Static<
  typeof ListInstitutionQueryStringSchema
>;

export const ListInstitutionResponseSchema = Type.Object({
  data: Type.Array(InstitutionSchema),
  pagination: PaginationSchema,
});

export type ListInstitutionResponse = Static<
  typeof ListInstitutionResponseSchema
>;
