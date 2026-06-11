import { type Static, Type } from '@sinclair/typebox'

export const ApiErrorSchema = Type.Object({
  code: Type.String(),
  message: Type.String(),
})

export type ApiError = Static<typeof ApiErrorSchema>
