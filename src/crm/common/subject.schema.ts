import { Type, type Static } from "@sinclair/typebox";
import {
  PaginationQueryStringSchema,
  PaginationSchema,
  TimestampSchema,
} from "../../common";
import { CountSchema } from "../../common/utils.schema";

export const SubjectListFiltersSchema = Type.Intersect([
  Type.Object({
    semester: Type.Optional(Type.String()),
    offeringYear: Type.Optional(Type.String()),
    subjectLecturer: Type.Optional(Type.String()),
    q: Type.Optional(Type.String()),
  }),
  PaginationQueryStringSchema,
]);

export type SubjectListFilters = Static<typeof SubjectListFiltersSchema>;

export const SearchSubjectQueryStringSchema = Type.Intersect([
  Type.Object({
    institutionId: Type.Optional(Type.String()),
    facultyId: Type.Optional(Type.String()),
  }),
  SubjectListFiltersSchema,
]);

export type SearchSubjectQueryString = Static<
  typeof SearchSubjectQueryStringSchema
>;

export const InformationCountSchema = Type.Object({
  label: Type.String(),
  count: CountSchema,
  description: Type.Optional(Type.String()),
});

export type InformationCount = Static<typeof InformationCountSchema>;

export const SubjectAvatarSchema = Type.Object({
  userProfile: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
});

export type SubjectAvatar = Static<typeof SubjectAvatarSchema>;

export const SubjectResourceSummarySchema = Type.Object({
  byProcessingStatus: Type.Record(Type.String(), CountSchema),
  lectureTypeCount: Type.Optional(InformationCountSchema),
  tutorialTypeCount: Type.Optional(InformationCountSchema),
  assessmentTypeCount: Type.Optional(InformationCountSchema),
  labsTypeCount: Type.Optional(InformationCountSchema),
  unitGuideTypeCount: Type.Optional(InformationCountSchema),
  pastExamTypeCount: Type.Optional(InformationCountSchema),
  textbookTypeCount: Type.Optional(InformationCountSchema),
});

export type SubjectResourceSummary = Static<
  typeof SubjectResourceSummarySchema
>;

export const SubjectCardItemSchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  code: Type.String(),
  lecturer: Type.Optional(SubjectAvatarSchema),
  description: Type.Optional(Type.String()),
  totalResourceCount: InformationCountSchema,
  collectionCount: InformationCountSchema,
  resourceSummary: SubjectResourceSummarySchema,
  updateStatus: Type.String(),
  timestamps: TimestampSchema,
});

export type SubjectCardItem = Static<typeof SubjectCardItemSchema>;

export const SubjectListSummarySchema = Type.Object({
  totalSubjectCount: CountSchema,
  totalResourcesCount: CountSchema,
  totalCollectionCount: CountSchema,
  totalPublishedCount: CountSchema,
  totalReviewNeededCount: CountSchema,
  totalProcessingCount: CountSchema,
});

export type SubjectListSummary = Static<typeof SubjectListSummarySchema>;

export const SubjectListReplySchema = Type.Object({
  overallSummary: SubjectListSummarySchema,
  subjects: Type.Array(SubjectCardItemSchema),
  pagination: PaginationSchema,
});

export type SubjectListReply = Static<typeof SubjectListReplySchema>;

// Compatibility exports for existing search consumers.
export const OverallSummarySchema = SubjectListSummarySchema;
export type OverallSummary = SubjectListSummary;
export const SearchSubjectPageReplySchema = SubjectListReplySchema;
export type SearchSubjectPageReply = SubjectListReply;
