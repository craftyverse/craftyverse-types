import { type Static, Type } from "@sinclair/typebox";
import { FacultySchema } from "../../common";

export const UpdateFacultyRequestSchema = Type.Object({
  facultyId: Type.String(),
  fields: Type.Partial(FacultySchema, {
    minProperties: 1,
    additionalProperties: false,
  }),
});

export type UpdateFacultyRequest = Static<typeof UpdateFacultyRequestSchema>;

export const UpdateFacultyReplySchema = FacultySchema;

export type UpdateFacultyReply = Static<typeof UpdateFacultyReplySchema>;
