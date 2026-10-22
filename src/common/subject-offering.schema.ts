import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";
import { InstitutionSchema } from "./institution.schema";
import { TimestampSchema } from "./timestamp.schema";
import { UserSchema } from "./user.schema";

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
  academicPeriodId: Type.String(),
  code: Type.String({ maxLength: 32 }),
  status: Type.String({ maxLength: 50 }),
  // Omitted relationships were not loaded.
  institution: Type.Optional(InstitutionSchema),
  academicPeriod: Type.Optional(SubjectAcademicPeriodSchema),
  // Staff roles belong to an offering, rather than to the subject itself.
  staff: Type.Optional(Type.Array(SubjectOfferingStaffSchema)),
  TimestampSchema,
});

export type SubjectOffering = Static<typeof SubjectOfferingSchema>;
