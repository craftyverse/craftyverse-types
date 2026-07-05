import { type Static, Type } from "@sinclair/typebox";
import { UserStatusSchema } from "../../common/user.schema";

export const VerifyUserRequestSchema = Type.Object({
  otp: Type.String(),
  email: Type.String(),
});

export type VerifyUserRequest = Static<typeof VerifyUserRequestSchema>;

export const VerifyUserReplySchema = Type.Object({
  status: UserStatusSchema,
  reason: Type.Optional(Type.String()),
});

export type VerifyUserReply = Static<typeof VerifyUserReplySchema>;
