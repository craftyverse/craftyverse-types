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

export const SubjectOfferingDeliveryModeSchema = Type.Union([
  Type.Literal("online"),
  Type.Literal("campus"),
  Type.Literal("hybrid"),
]);

export type SubjectOfferingDeliveryMode = Static<
  typeof SubjectOfferingDeliveryModeSchema
>;
export const SubjectOfferingStatusSchema = Type.Union([
  Type.Literal("draft"),
  Type.Literal("scheduled"),
  Type.Literal("active"),
  Type.Literal("completed"),
  Type.Literal("archived"),
]);

export type SubjectOfferingStatus = Static<typeof SubjectOfferingStatusSchema>;

export const SubjectOfferingStaffSchema = UserSchema;

export type SubjectOfferingStaff = Static<typeof SubjectOfferingStaffSchema>;

export const SubjectOfferingSchema = Type.Object({
  id: Type.String(),
  institutionId: Type.String(),
  subjectId: Type.String(),
  academicPeriodId: Type.String(),
  code: Type.String({ maxLength: 32 }),
  status: SubjectOfferingStatusSchema,
  // Omitted relationships were not loaded.
  institution: Type.Optional(InstitutionSchema),
  academicPeriod: Type.Optional(SubjectAcademicPeriodSchema),
  // Staff roles belong to an offering, rather than to the subject itself.
  staff: Type.Optional(Type.Array(SubjectOfferingStaffSchema)),
  deliveryMode: SubjectOfferingDeliveryModeSchema,
  enrolledStudentCount: Type.Optional(Type.Number({ minimum: 0 })),
});

export type SubjectOffering = Static<typeof SubjectOfferingSchema>;
