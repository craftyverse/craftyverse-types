import { Type, type Static } from "@sinclair/typebox";

export const CountSchema = Type.Integer({ minimum: 0 });

export type Count = Static<typeof CountSchema>;
