import { type Static, Type } from "@sinclair/typebox";

export const LoginRequestSchema = Type.Object({
  email: Type.String(),
  password: Type.String(),
});

export type LoginRequest = Static<typeof LoginRequestSchema>;

export const LoginReplySchema = Type.Object({
  accessToken: Type.Optional(Type.String()),
  refreshToken: Type.Optional(Type.String()),
  idToken: Type.Optional(Type.String()),
});

export type LoginReply = Static<typeof LoginReplySchema>;
