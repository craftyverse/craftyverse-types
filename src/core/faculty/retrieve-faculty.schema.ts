import { Type, type Static } from "@sinclair/typebox";
import { FacultySchema } from "../../common";

export const RetrieveFacultyParamSchema = Type.Object({
  facultyId: Type.String(),
});

export type RetrieveFacultyParam = Static<typeof RetrieveFacultyParamSchema>;

export const RetrieveFacultyReplySchema = FacultySchema;

export type RetrieveFacultyReply = Static<typeof RetrieveFacultyReplySchema>;
