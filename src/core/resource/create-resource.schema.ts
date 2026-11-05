import { type Static, Type } from "@sinclair/typebox";
import {
  ResourceSchema,
  ResourceVisibilitySchema,
} from "../../common/resource.schema";

export const CreateResourceRequestSchema = Type.Intersect([
  Type.Pick(ResourceSchema, [
    "subjectId",
    "ownerUserId",
    "title",
    "resourceType",
    "status",
    "processingStatus",
    "description",
    "storageKey",
    "originalFilename",
    "mimeType",
    "sizeBytes",
    "sourceUrl",
    "contentHash",
    "metadata",
  ]),
  Type.Object({
    subjectOfferingId: Type.Optional(Type.String()),
    visibility: Type.Optional(ResourceVisibilitySchema),
  }),
]);

export type CreateResourceRequest = Static<typeof CreateResourceRequestSchema>;

export const CreateResourceReplySchema = ResourceSchema;

export type CreateResourceReply = Static<typeof CreateResourceReplySchema>;
