import { Type, type Static } from "@sinclair/typebox";
import {
  PaginationQueryStringSchema,
  PaginationSchema,
  SubjectSchema,
} from "../../common";

const CountSchema = Type.Integer({ minimum: 0 });

export const SearchSubjectQueryStringSchema = Type.Intersect([
  Type.Object({
    facultyId: Type.Optional(Type.String()),
    semester: Type.Optional(Type.String()),
    offeringYear: Type.Optional(Type.String()),
    subjectCoordinator: Type.Optional(Type.String()),
    q: Type.Optional(Type.String()),
  }),
  PaginationQueryStringSchema,
]);

export type SearchSubjectQueryString = Static<
  typeof SearchSubjectQueryStringSchema
>;

export const SearchSubjectItemSchema = Type.Object({
  subject: SubjectSchema,
  resourceSummary: Type.Object({
    total: CountSchema,
    byType: Type.Record(Type.String(), CountSchema),
    byProcessingStatus: Type.Record(Type.String(), CountSchema),
  }),
  collectionCount: CountSchema,
});

export type SearchSubjectItem = Static<typeof SearchSubjectItemSchema>;

export const SearchSubjectReplySchema = Type.Object({
  data: Type.Array(SearchSubjectItemSchema),
  pagination: PaginationSchema,
});

export type SearchSubjectReply = Static<typeof SearchSubjectReplySchema>;
