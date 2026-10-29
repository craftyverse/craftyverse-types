import { Type, type Static } from "@sinclair/typebox";
import {
  ResourceSchema,
  SubjectOfferingSchema,
  SubjectSchema,
} from "../../common";

export const RetrieveSubjectParamSchema = Type.Object({
  subjectId: Type.String(),
});

export type RetrieveSubjectParam = Static<typeof RetrieveSubjectParamSchema>;

export const RetireveSubjectOverviewReplySchema = Type.Object({
  subject: SubjectSchema,
  recentOfferings: Type.Optional(
    Type.Array(SubjectOfferingSchema, { maxItems: 10 }),
  ),
  sharedResources: Type.Optional(Type.Array(ResourceSchema, { maxItems: 10 })),

  // TODO: Notifications and updates post MVP
});

export type RetireveSubjectReply = Static<
  typeof RetireveSubjectOverviewReplySchema
>;
