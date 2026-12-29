import { createFetch, createSchema } from "@better-fetch/fetch";
import { z } from "zod";
const API_URL = import.meta.env.VITE_API_URL;

const chatSchema = z.object({
  _id: z.string(),
  isGroup: z.boolean(),
  members: z.array(z.string()),
  title: z.string().nullable().optional(),
  groupAdmin: z.string().nullable().optional(),
  __v: z.number(),
});

const schema = createSchema({
  "/chat": {
    output: z.array(chatSchema),
  },
});

export const $fetch = createFetch({
  baseURL: API_URL,
  credentials: "include",
  schema,
});
