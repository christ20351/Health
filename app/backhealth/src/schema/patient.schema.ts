import z from "zod";

export const patientZ = z.object({
  birthday: z.date(),
  placeOfBirth: z.string(),
  city: z.string(),
  age: z.string(),
});


