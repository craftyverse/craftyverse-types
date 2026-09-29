import { type Static, Type } from "@sinclair/typebox";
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

export const ListFacultyItemSchema = Type.Object({
  ...FacultySchema.properties,
  subjectCount: Type.Integer({ minimum: 0 }),
  resourceCount: Type.Integer({ minimum: 0 }),
});

export type ListFacultyItem = Static<typeof ListFacultyItemSchema>;

export const ListFacultyReplySchema = Type.Object({
  data: Type.Array(ListFacultyItemSchema),
  pagination: PaginationSchema,
});

export type ListFacultyReply = Static<typeof ListFacultyReplySchema>;
