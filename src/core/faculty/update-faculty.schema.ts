import { type Static, Type } from "@sinclair/typebox";
import { FacultySchema } from "../../common";

const UpdateFacultyFieldsSchema = Type.Partial(
  Type.Pick(FacultySchema, [
    "type",
    "name",
    "code",
    "description",
    "status",
    "iconKey",
    "colorKey",
  ]),
  {
    minProperties: 1,
    additionalProperties: false,
  },
);

export const UpdateFacultyRequestSchema = Type.Object({
  facultyId: Type.String(),
  fields: UpdateFacultyFieldsSchema,
});

export type UpdateFacultyRequest = Static<typeof UpdateFacultyRequestSchema>;

export const UpdateFacultyReplySchema = FacultySchema;

export type UpdateFacultyReply = Static<typeof UpdateFacultyReplySchema>;
