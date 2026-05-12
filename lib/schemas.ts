import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Вкажіть ім'я"),
  phone: z.string().min(7, "Вкажіть номер телефону"),
  message: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
