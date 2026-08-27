import { type Static } from "@sinclair/typebox";
import { CurrentUserSchema } from "../common";

export const CurrentUserResponseSchema = CurrentUserSchema;
export type CurrentUserResponse = Static<typeof CurrentUserResponseSchema>;
