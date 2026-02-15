import { z } from "zod";

// Contact Page
export const contactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email().max(120),
  phone: z.string().min(5).max(30).optional(),
  service: z.string(),
  message: z.string().min(10).max(800),
});


// Vacation Page
export const vacationSchema = z.object({
  fullName: z.string().min(2).max(80),
  email: z.string().email().max(120),
  arrivalCity: z.string().min(2).max(120),
  phone: z.string().min(5).max(30).optional(),
  dateOfBirth: z.string().min(4).max(40),
  departureDate: z.string().min(4).max(40),
  returnDate: z.string().min(4).max(40),
  numberOfGuests: z.coerce.number().int().min(1),
  additionalInfo: z.string().max(800).optional().default(""),
});


export type ContactPayload = z.infer<typeof contactSchema>;
export type VacationPayload = z.infer<typeof vacationSchema>;
