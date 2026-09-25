import { Type, type Static } from "@sinclair/typebox";
import { InstitutionStatusSchema, PaginationSchema } from "../../common";

export const ListInstitutionQueryStringSchema = Type.Object({
  page: Type.Optional(Type.Integer({ minimum: 1, default: 1 })),
  pageSize: Type.Optional(
    Type.Integer({ minimum: 1, maximum: 100, default: 20 }),
  ),
});

export type ListInstitutionQueryString = Static<
  typeof ListInstitutionQueryStringSchema
>;

export const ListInstitutionLocationSchema = Type.Object({
  city: Type.String(),
  state: Type.String(),
});

export type ListInstitutionLocation = Static<
  typeof ListInstitutionLocationSchema
>;

export const ListInstitutionAdminUserSchema = Type.Object({
  id: Type.String(),
  userProfileAssetId: Type.Optional(Type.String()),
});

export type ListInstitutionAdminUser = Static<
  typeof ListInstitutionAdminUserSchema
>;

export const ListInstitutionItemSchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  type: Type.String(),
  logoAssetId: Type.Optional(Type.String()),
  InstitutionImageAssetId: Type.Optional(Type.String()),
  location: ListInstitutionLocationSchema,
  courseCount: Type.Optional(Type.Number()),
  resourceCount: Type.Optional(Type.Number()),
  facultyCount: Type.Number(),
  edititedAdmins: Type.Optional(Type.Array(ListInstitutionAdminUserSchema)),
  status: InstitutionStatusSchema,
});

export type ListInstitutionItem = Static<typeof ListInstitutionItemSchema>;

export const ListInstitutionResponseSchema = Type.Object({
  data: Type.Array(ListInstitutionItemSchema),
  pagination: PaginationSchema,
});

export type ListInstitutionResponse = Static<
  typeof ListInstitutionResponseSchema
>;
