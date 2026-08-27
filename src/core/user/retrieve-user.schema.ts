import { type Static } from "@sinclair/typebox";
import { UserSchema } from "../../common";

export const RetrieveUserReplySchema = UserSchema;
export type RetrieveUserReply = Static<typeof RetrieveUserReplySchema>;
