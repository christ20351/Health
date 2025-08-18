import z from "zod";

export const workSpaceZ = z.object({
  name: z.string(),
  description: z.string().nullable(),
  address: z.string(),
  phone: z.string(),
  city: z.string(),
})