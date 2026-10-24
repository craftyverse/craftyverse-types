import { Type, type Static } from "@sinclair/typebox";
import { PaginationQueryStringSchema, PaginationSchema } from "../../common";
import { CountSchema } from "../../common/utils.schema";

export const SearchSubjectQueryStringSchema = Type.Intersect([
  Type.Object({
    institutionId: Type.Optional(Type.String()),
    facultyId: Type.Optional(Type.String()),
    semester: Type.Optional(Type.String()),
    offeringYear: Type.Optional(Type.String()),
    subjectLecturer: Type.Optional(Type.String()),
    q: Type.Optional(Type.String()),
  }),
  PaginationQueryStringSchema,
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

export const SubjectCardItemSchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  code: Type.String(),
  lecturer: Type.Optional(SubjectAvatarSchema),
  description: Type.Optional(Type.String()),
  totalResourceCount: InformationCountSchema,
  collectionCount: InformationCountSchema,
  resourceSummary: Type.Object({
    lectureTypeCount: Type.Optional(InformationCountSchema),
    tutorialTypeCount: Type.Optional(InformationCountSchema),
    assessmentTypeCount: Type.Optional(InformationCountSchema),
    labsTypeCount: Type.Optional(InformationCountSchema),
    unitGuideTypeCount: Type.Optional(InformationCountSchema),
    pastExamTypeCount: Type.Optional(InformationCountSchema),
    textbookTypeCount: Type.Optional(InformationCountSchema),
  }),
  updateStatus: Type.String(),
});

export type SubjectCardItem = Static<typeof SubjectCardItemSchema>;

export const OverallSummarySchema = Type.Object({
  totalSubjectCount: CountSchema,
  totalResourcesCount: CountSchema,
  totalCollectionCount: CountSchema,
  totalPublishedCount: CountSchema,
  totalReviewNeededCount: CountSchema,
  totalProcessingCount: CountSchema,
});

export type OverallSummary = Static<typeof OverallSummarySchema>;

export const SearchSubjectPageReplySchema = Type.Object({
  overallSummary: OverallSummarySchema,
  subjects: Type.Array(SubjectCardItemSchema),
  pagination: PaginationSchema,
});

export type SearchSubjectPageReply = Static<
  typeof SearchSubjectPageReplySchema
>;
