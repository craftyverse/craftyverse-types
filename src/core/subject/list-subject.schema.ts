import { Type, type Static } from "@sinclair/typebox";
import {
  PaginationQueryStringSchema,
  PaginationSchema,
  SubjectSchema,
} from "../../common";

const CountSchema = Type.Integer({ minimum: 0 });

export const ListSubjectQueryStringSchema = Type.Intersect([
  Type.Object({
    facultyId: Type.Optional(Type.String()),
    semester: Type.Optional(Type.String()),
    offeringYear: Type.Optional(Type.String()),
    subjectCoordinator: Type.Optional(Type.String()),
    q: Type.Optional(Type.String()),
  }),
  PaginationQueryStringSchema,
]);

export type ListSubjectQueryString = Static<
  typeof ListSubjectQueryStringSchema
>;

export const ListSubjectItemSchema = Type.Object({
  subject: SubjectSchema,
  resourceSummary: Type.Object({
    total: CountSchema,
    byType: Type.Record(Type.String(), CountSchema),
    byProcessingStatus: Type.Record(Type.String(), CountSchema),
  }),
  collectionCount: CountSchema,
});

export type ListSubjectItem = Static<typeof ListSubjectItemSchema>;

export const ListSubjectReplySchema = Type.Object({
  data: Type.Array(ListSubjectItemSchema),
  pagination: PaginationSchema,
});

export type ListSubjectReply = Static<typeof ListSubjectReplySchema>;
