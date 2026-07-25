import { type Static, Type } from "@sinclair/typebox";
import { UserStatusSchema } from "../../common/user.schema";

export const RegisterUserRequestSchema = Type.Object({
  firstName: Type.String(),
  lastName: Type.String(),
  email: Type.String(),
  password: Type.String(),
  confirmPassword: Type.String(),
  role: Type.String(),
});

export type RegisterUserRequest = Static<typeof RegisterUserRequestSchema>;

export const RegisterUserReplySchema = Type.Object({
  id: Type.String(),
  firstName: Type.String(),
  lastName: Type.String(),
  email: Type.String(),
  role: Type.String(),
  status: UserStatusSchema,
});

export type RegisterUserReply = Static<typeof RegisterUserReplySchema>;
