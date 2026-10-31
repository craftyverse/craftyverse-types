import { Type, type Static } from "@sinclair/typebox";

export const SubjectOfferingEnrolmentStatusSchema = Type.Union([
  Type.Literal("enrolled"),
  Type.Literal("withdrawn"),
  Type.Literal("completed"),
]);

export type SubjectOfferingEnrolmentStatus = Static<
  typeof SubjectOfferingEnrolmentStatusSchema
>;
