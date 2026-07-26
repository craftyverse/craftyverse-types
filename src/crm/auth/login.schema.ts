import { type Static, Type } from "@sinclair/typebox";
import { UserRoleSchema, UserSchema } from "../../common";

export const LoginRequestSchema = Type.Object({
  email: Type.String(),
  password: Type.String(),
});

export type LoginRequest = Static<typeof LoginRequestSchema>;

export const LoginReplySchema = Type.Object({
  accessToken: Type.Optional(Type.String()),
  refreshToken: Type.Optional(Type.String()),
  idToken: Type.Optional(Type.String()),
  user: UserSchema,
  role: UserRoleSchema,
});

export type LoginReply = Static<typeof LoginReplySchema>;
