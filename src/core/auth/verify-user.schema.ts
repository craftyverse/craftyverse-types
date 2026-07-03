import { type Static, Type } from "@sinclair/typebox";
import { UserSchema, type User } from "../../common/user.schema";

export const VerifyUserRequestSchema = Type.Object({
  otp: Type.String(),
  email: Type.String(),
});

export type VerifyUserRequest = Static<typeof VerifyUserRequestSchema>;

export const VerifyUserReplySchema = UserSchema;

export type VerifyUserReply = User;
