import { Type, type Static } from "@sinclair/typebox";
import {
  FacultySchema,
  PaginationQueryStringSchema,
  PaginationSchema,
} from "../../common";

export const ListFacultyQueryStringSchema = PaginationQueryStringSchema;

export type ListFacultyQueryString = Static<
  typeof ListFacultyQueryStringSchema
>;

export const ListFacultyParamSchema = Type.Object({
  institutionId: Type.String(),
});

export type ListFacultyParam = Static<typeof ListFacultyParamSchema>;

export const ListFacultyItemSchema = Type.Pick(FacultySchema, [
  "description",
  "code",
  "name",
]);

export type ListFacultyItem = Static<typeof ListFacultyItemSchema>;

export const ListFacultyReplySchema = Type.Object({
  data: Type.Array(ListFacultyItemSchema),
  pagination: PaginationSchema,
});

export type ListFacultyReply = Static<typeof ListFacultyReplySchema>;
