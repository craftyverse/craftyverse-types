import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";
import { InstitutionSchema } from "./institution.schema";
import { UserSchema } from "./user.schema";
import { TimestampSchema } from "./timestamp.schema";
import { FacultySchema } from "./faculty.schema";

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

export const SubjectAcademicPeriodSchema = Type.Object({
  id: Type.String(),
  institutionId: Type.String(),
  name: Type.String(),
  startsOn: NullableStringSchema,
  endsOn: NullableStringSchema,
  TimestampSchema,
});

export type SubjectAcademicPeriod = Static<typeof SubjectAcademicPeriodSchema>;

export const SubjectOfferingStaffSchema = UserSchema;

export type SubjectOfferingStaff = Static<typeof SubjectOfferingStaffSchema>;

export const SubjectOfferingSchema = Type.Object({
  id: Type.String(),
  institutionId: Type.String(),
  subjectId: Type.String(),
  academicPeriod: SubjectAcademicPeriodSchema,
  code: Type.String(),
  status: Type.String(),
  // Staff roles belong to an offering, rather than to the subject itself.
  staff: Type.Optional(Type.Array(SubjectOfferingStaffSchema)),
  TimestampSchema,
});

export type SubjectOffering = Static<typeof SubjectOfferingSchema>;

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
