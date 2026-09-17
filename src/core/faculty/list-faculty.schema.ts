import { type Static, Type } from "@sinclair/typebox";
import {
  FacultySchema,
  FacultyStatusSchema,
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

export const ListFacultyReplySchema = Type.Object({
  data: Type.Array(FacultySchema),
  pagination: PaginationSchema,
});

export type ListFacultyReply = Static<typeof ListFacultyReplySchema>;
