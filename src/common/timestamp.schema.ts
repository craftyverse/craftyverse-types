import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";

export const TimestampSchema = Type.Object({
  createdAt: Type.String(),
  updatedAt: Type.Optional(Type.String()),
  deletedAt: NullableStringSchema,
});

export type Timestamp = Static<typeof TimestampSchema>;
