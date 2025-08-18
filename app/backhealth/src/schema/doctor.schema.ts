import { z } from 'zod';

export const doctorSchema = z.object({
  city: z.string().min(1, 'La ville est requise'),
  phone: z.string()
    .min(8, 'Le numéro de téléphone doit contenir au moins 8 chiffres')
    .regex(/^[0-9+\-\s()]+$/, 'Le numéro de téléphone contient des caractères invalides'),
  specialisation: z.string().min(1, 'La spécialisation est requise'),
});

export type DoctorFormData = z.infer<typeof doctorSchema>;