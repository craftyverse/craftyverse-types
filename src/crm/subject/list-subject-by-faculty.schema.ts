import { Type, type Static } from "@sinclair/typebox";
import {
  SubjectListReplySchema,
  SubjectListFiltersSchema,
} from "../common/subject.schema";

export const ListSubjectByFacultyParamsSchema = Type.Object({
  facultyId: Type.String({ minLength: 1 }),
});

export type ListSubjectByFacultyParams = Static<
  typeof ListSubjectByFacultyParamsSchema
>;

// Faculty scope comes from the route; callers cannot change it through filters.
export const ListSubjectByFacultyQuerySchema = SubjectListFiltersSchema;

export type ListSubjectByFacultyQuery = Static<
  typeof ListSubjectByFacultyQuerySchema
>;

// The faculty list uses the same public cards, overall totals, and pagination.
export const ListSubjectByFacultyReplySchema = SubjectListReplySchema;

export type ListSubjectByFacultyReply = Static<
  typeof ListSubjectByFacultyReplySchema
>;
