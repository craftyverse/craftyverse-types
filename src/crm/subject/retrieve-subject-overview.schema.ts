import { Type, type Static } from "@sinclair/typebox";
import {
  ResourceVisibilitySchema,
  SubjectOfferingStatusSchema,
} from "../../common";

export const RetrieveSubjectOverviewParamSchema = Type.Object({
  subjectId: Type.String(),
});

export type RetrieveSubjectOverviewParam = Static<
  typeof RetrieveSubjectOverviewParamSchema
>;

export const RetrieveSubjectOverviewAcademicPeriodSchema = Type.Object({
  name: Type.String(),
  startsOn: Type.String(),
  endsOn: Type.String(),
});

export type RetrieveSubjectOverviewAcademicPeriod = Static<
  typeof RetrieveSubjectOverviewAcademicPeriodSchema
>;

export const RetrieveSubjectOverviewTeachingStaffSchema = Type.Object({
  name: Type.String(),
  type: Type.String(),
  profileUrl: Type.Optional(Type.String()),
});

export type RetrieveSubjectOverviewTeachingStaff = Static<
  typeof RetrieveSubjectOverviewTeachingStaffSchema
>;

export const RetrieveSubjectOverviewSubjectOfferingSchema = Type.Object({
  deliveryMode: Type.String(),
  status: SubjectOfferingStatusSchema,
  academicPeriod: Type.Optional(RetrieveSubjectOverviewAcademicPeriodSchema),
  teachingStaff: Type.Optional(
    Type.Array(RetrieveSubjectOverviewTeachingStaffSchema),
  ),
  enrolledStudentCount: Type.Optional(Type.Number({ minimum: 0 })),
});

export type RetrieveSubjectOverviewSubjectOffering = Static<
  typeof RetrieveSubjectOverviewSubjectOfferingSchema
>;

export const RetrieveSubjectOverviewSharedResourceSchema = Type.Object({
  type: Type.String(),
  documentName: Type.String(),
  visibility: ResourceVisibilitySchema,
  createdAt: Type.String(),
  updatedAt: Type.String(),
});

export type RetrieveSubjectOverviewSharedResource = Static<
  typeof RetrieveSubjectOverviewSharedResourceSchema
>;

export const RetrieveSubjectOverviewReplySchema = Type.Object({
  subjectInformation: Type.Object({
    name: Type.String(),
    code: Type.String(),
    status: Type.String(),
    description: Type.Optional(Type.String()),
  }),
  subjectOfferings: Type.Optional(
    Type.Array(RetrieveSubjectOverviewSubjectOfferingSchema),
  ),
  sharedResources: Type.Optional(
    Type.Array(RetrieveSubjectOverviewSharedResourceSchema),
  ),
});

export type RetrieveSubjectOverviewReply = Static<
  typeof RetrieveSubjectOverviewReplySchema
>;
