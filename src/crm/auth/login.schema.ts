import { type Static, Type } from "@sinclair/typebox";
import { UserRoleSchema } from "../../common";
import { CurrentUserSchema } from "../common/user.schema";

export const LoginRequestSchema = Type.Object({
  email: Type.String(),
  password: Type.String(),
});

export type LoginRequest = Static<typeof LoginRequestSchema>;

export const LoginReplySchema = Type.Object({
  accessToken: Type.Optional(Type.String()),
  refreshToken: Type.Optional(Type.String()),
  idToken: Type.Optional(Type.String()),
  user: CurrentUserSchema,
  role: UserRoleSchema,
});

export type LoginReply = Static<typeof LoginReplySchema>;
