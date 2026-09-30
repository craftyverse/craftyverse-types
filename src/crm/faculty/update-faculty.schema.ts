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

export type UpdateFacultyRequestSchema = Static<
  typeof UpdateFacultyRequestSchema
>;

export const UpdateFacultyReplySchema = Type.Object({
  id: Type.String(),
});

export type UpdateFacultyReply = Static<typeof UpdateFacultyReplySchema>;
