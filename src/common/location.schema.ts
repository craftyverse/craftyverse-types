import { type Static, Type } from "@sinclair/typebox";
import { NullableStringSchema } from "./errors";

export const LocationReuqestSchema = Type.Object({
  addressLine1: Type.Optional(Type.String()),
  addressLine2: Type.Optional(Type.String()),
  city: Type.String(),
  state: Type.String(),
  country: Type.String(),
  timezone: Type.String(),
});

export type LocationRequest = Static<typeof LocationReuqestSchema>;

export const LocationSchema = Type.Object({
  id: Type.String(),
  addressLine1: Type.Optional(Type.String()),
  addressLine2: Type.Optional(Type.String()),
  city: Type.String(),
  state: Type.String(),
  country: Type.String(),
  timezone: Type.String(),
  createdAt: Type.String(),
  updatedAt: Type.String(),
  deletedAt: NullableStringSchema,
});
export type Location = Static<typeof LocationSchema>;
