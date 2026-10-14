import { Type, type Static } from "@sinclair/typebox";

export const RetrieveFacultySummaryParamSchema = Type.Object({
  facultyId: Type.String(),
});

export type RetrieveFacultySummaryParam = Static<
  typeof RetrieveFacultySummaryParamSchema
>;

export const RetrieveFacultySumaryReplySchema = Type.Object({
  unitCount: Type.Number({ default: 0, minimum: 0 }),
  resourceCount: Type.Number({ default: 0, minimum: 0 }),
  publishedResourceCount: Type.Number({ default: 0, minimum: 0 }),
  draftResourceCount: Type.Number({ default: 0, minimum: 0 }),
  processingResourceCount: Type.Number({ default: 0, minimum: 0 }),
  collectionCount: Type.Number({ default: 0, minimum: 0 }),
});

export type RetrieveFacultySumaryReply = Static<
  typeof RetrieveFacultySumaryReplySchema
>;
