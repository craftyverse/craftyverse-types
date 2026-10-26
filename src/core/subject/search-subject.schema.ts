import { Type, type Static } from "@sinclair/typebox";
import {
  PaginationQueryStringSchema,
  PaginationSchema,
  SubjectOfferingSchema,
  SubjectSchema,
} from "../../common";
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

export const SearchSubjectContentItemSchema = Type.Object({
  subject: Type.Omit(SubjectSchema, ["offerings", "courses"]),
  selectedOffering: Type.Optional(SubjectOfferingSchema),
  resourceSummary: Type.Object({
    total: CountSchema,
    byType: Type.Record(Type.String(), CountSchema),
    byProcessingStatus: Type.Record(Type.String(), CountSchema),
  }),
  collectionCount: CountSchema,
});

export const SearchSubjectReplySchema = Type.Object({
  overallSummary: Type.Object({
    collectionTotal: CountSchema,
    total: CountSchema,
    byType: Type.Record(Type.String(), CountSchema),
    byProcessingStatus: Type.Record(Type.String(), CountSchema),
  }),
  data: Type.Array(SearchSubjectContentItemSchema),
  pagination: PaginationSchema,
});

export type SearchSubjectReply = Static<typeof SearchSubjectReplySchema>;
