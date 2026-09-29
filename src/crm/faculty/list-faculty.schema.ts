import { Type, type Static } from "@sinclair/typebox";
import { FacultySchema } from "../../common";

export const ListFacultyParamSchema = Type.Object({
  institutionId: Type.String(),
});

export type ListFacultyParam = Static<typeof ListFacultyParamSchema>;

export const ListFacultyItemSchema = Type.Object({
  ...Type.Pick(FacultySchema, [
    "id",
    "status",
    "name",
    "description",
    "iconKey",
    "colorKey",
  ]).properties,
  subjectCount: Type.Integer({ minimum: 0 }),
  resourceCount: Type.Integer({ minimum: 0 }),
});

export type ListFacultyItem = Static<typeof ListFacultyItemSchema>;

export const ListFacultyReplySchema = Type.Array(ListFacultyItemSchema);

export type ListFacultyReply = Static<typeof ListFacultyReplySchema>;
