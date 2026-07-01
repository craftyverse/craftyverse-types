import { type Static, Type } from "@sinclair/typebox";

export const UserExistsQueryStringSchema = Type.Object({
  email: Type.String(),
});

export type UserExistsQueryString = Static<typeof UserExistsQueryStringSchema>;

export const UserExistsResponseSchema = Type.Object({
  email: Type.String(),
  userExists: Type.Boolean(),
});

export type UserExistsResponse = Static<typeof UserExistsResponseSchema>;
