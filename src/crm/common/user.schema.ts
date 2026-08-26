import { Type, type Static } from "@sinclair/typebox";
import { UserSchema } from "../../common";

export const CurrentUserSchema = Type.Pick(UserSchema, [
  "id",
  "email",
  "firstName",
  "lastName",
  "status",
  "createdAt",
  "updatedAt",
  "role",
]);

export type CurrentUser = Static<typeof CurrentUserSchema>;
