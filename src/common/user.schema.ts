import { type Static, Type } from "@sinclair/typebox";

const NullableStringSchema = Type.Union([Type.String(), Type.Null()]);

export const UserStatusSchema = Type.Union([
  Type.Literal("unverified"),
  Type.Literal("verified"),
]);

export type UserStatus = Static<typeof UserStatusSchema>;

export const UserSchema = Type.Object({
  id: Type.String(),
  auth0UserId: NullableStringSchema,
  email: Type.String(),
  firstName: Type.String(),
  lastName: Type.String(),
  status: Type.Union([UserStatusSchema, Type.Null()]),
  otpHash: NullableStringSchema,
  otpHashExpiration: NullableStringSchema,
  otpAttempts: Type.Number(),
  otpLastSentAt: NullableStringSchema,
  createdAt: Type.String(),
  updatedAt: Type.String(),
  deletedAt: NullableStringSchema,
});

export type User = Static<typeof UserSchema>;
