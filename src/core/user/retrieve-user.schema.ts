import { Type, type Static } from "@sinclair/typebox";
import { UserSchema } from "../../common";

export const RetrieveUserQueryParamSchema = Type.Object({
  email: Type.String(),
  auth0UserId: Type.String(),
});

export type RetrieveUserQueryParam = Static<
  typeof RetrieveUserQueryParamSchema
>;

export const RetrieveUserReplySchema = UserSchema;
export type RetrieveUserReply = Static<typeof RetrieveUserReplySchema>;
