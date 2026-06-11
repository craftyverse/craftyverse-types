import { type Static, Type } from '@sinclair/typebox'

export const UserExistsQuerySchema = Type.Object({
  email: Type.String(),
})

export type UserExistsQuery = Static<typeof UserExistsQuerySchema>

export const UserExistsResponseSchema = Type.Object({
  email: Type.String(),
  userExists: Type.Boolean(),
})

export type UserExistsResponse = Static<typeof UserExistsResponseSchema>
