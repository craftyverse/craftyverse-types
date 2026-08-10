import { type Static, Type } from "@sinclair/typebox";

export const ApiErrorSchema = Type.Object({
  code: Type.String(),
  message: Type.String(),
});

export type ApiError = Static<typeof ApiErrorSchema>;

export const NullableStringSchema = Type.Union([Type.String(), Type.Null()]);
export type NullableString = Static<typeof NullableStringSchema>;
