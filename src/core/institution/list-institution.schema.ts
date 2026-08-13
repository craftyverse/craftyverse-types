import { type Static, Type } from "@sinclair/typebox";
import { InstitutionSchema } from "../../common";
import { PaginationSchema } from "../../common/pagination.schema";

export const ListInstitutionQueryStringSchema = Type.Object({
  page: Type.Optional(Type.Integer({ minimum: 1, default: 1 })),
  pageSize: Type.Optional(
    Type.Integer({ minimum: 1, maximum: 100, default: 20 }),
  ),
});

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
