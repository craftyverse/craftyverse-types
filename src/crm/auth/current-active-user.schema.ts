import { type Static } from "@sinclair/typebox";
import { CurrentUserSchema } from "../common";

export const CurrentActiveUserResponseSchema = CurrentUserSchema;
export type CurrentActiveUserResponse = Static<
  typeof CurrentActiveUserResponseSchema
>;
