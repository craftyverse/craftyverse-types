import { type Static, Type } from "@sinclair/typebox";

export const LocationSchema = Type.Object({
  id: Type.String(),
  addressLine1: Type.Optional(Type.String()),
  addressLine2: Type.Optional(Type.String()),
  city: Type.String(),
  state: Type.String(),
  country: Type.String(),
});
export type Location = Static<typeof LocationSchema>;
