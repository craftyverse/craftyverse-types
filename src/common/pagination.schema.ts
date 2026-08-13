import { type Static, Type } from "@sinclair/typebox";

export const PaginationSchema = Type.Object({
  pagination: Type.Object({
    page: Type.Integer({ minimum: 1 }),
    pageSize: Type.Integer({ minimum: 1, maximum: 100 }),
    total: Type.Integer({ minimum: 0 }),
    totalPages: Type.Integer({ minimum: 0 }),
  }),
});

export type Pagination = Static<typeof PaginationSchema>;
