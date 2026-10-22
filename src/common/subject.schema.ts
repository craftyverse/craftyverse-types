import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";
import { InstitutionSchema } from "./institution.schema";
import { UserSchema } from "./user.schema";
import { TimestampSchema } from "./timestamp.schema";
import { FacultySchema } from "./faculty.schema";
import { SubjectOfferingSchema } from "./subject-offering.schema";

export {
  SubjectAcademicPeriodSchema,
  SubjectOfferingStaffSchema,
  SubjectOfferingSchema,
  type SubjectAcademicPeriod,
  type SubjectOfferingStaff,
  type SubjectOffering,
} from "./subject-offering.schema";

export const SubjectCourseSchema = Type.Object({
  id: Type.String(),
  institutionId: Type.String(),
  facultyId: Type.String(),
  type: Type.String(),
  name: Type.String(),
  code: Type.String(),
  description: Type.Optional(NullableStringSchema),
  status: Type.String(),
  TimestampSchema,
});

export type SubjectCourse = Static<typeof SubjectCourseSchema>;

export const SubjectStatusSchema = Type.Union([
  Type.Literal("draft"),
  Type.Literal("archived"),
  Type.Literal("active"),
  Type.Literal("deleted"),
]);

export type SubjectStatus = Static<typeof SubjectStatusSchema>;

export const SubjectTypeSchema = Type.Union([
  Type.Literal("school"),
  Type.Literal("university"),
  Type.Literal("vocational"),
]);

export type SubjectType = Static<typeof SubjectTypeSchema>;

export const SubjectSchema = Type.Object({
  id: Type.String(),
  owningFaculty: FacultySchema,
  createdBy: UserSchema,
  type: SubjectTypeSchema,
  name: Type.String(),
  code: Type.String(),
  abbreviatedName: Type.Optional(NullableStringSchema),
  description: Type.Optional(NullableStringSchema),
  themeColor: Type.Optional(NullableStringSchema),
  brandImageAssetId: Type.Optional(NullableStringSchema),
  // The model does not currently constrain subject statuses to an enum.
  status: SubjectStatusSchema,
  // Omitted relationships were not loaded; an empty array means none exist.
  // Courses are resolved through course_subject and may span faculties.
  courses: Type.Optional(Type.Array(SubjectCourseSchema)),
  offerings: Type.Optional(Type.Array(SubjectOfferingSchema)),
  creationInfo: TimestampSchema,
});

export type Subject = Static<typeof SubjectSchema>;
