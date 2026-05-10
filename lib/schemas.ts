import { z } from "zod";

export const serviceSchema = z.object({
  title: z.string().min(2, "Вкажіть назву"),
  description: z.string().min(12, "Опис має містити щонайменше 12 символів"),
  price: z.string().min(1, "Вкажіть ціну")
});

export const doctorSchema = z.object({
  name: z.string().min(2, "Вкажіть ім'я"),
  specialization: z.string().min(4, "Вкажіть спеціалізацію"),
  experience: z.string().min(2, "Вкажіть досвід"),
  photo: z.string().url("Вкажіть коректний URL зображення")
});

export const promotionSchema = z.object({
  title: z.string().min(2, "Вкажіть назву"),
  description: z.string().min(12, "Опис має містити щонайменше 12 символів"),
  date: z.string().min(1, "Вкажіть дату")
});

export const contactSchema = z.object({
  name: z.string().min(2, "Вкажіть ім'я"),
  phone: z.string().min(7, "Вкажіть номер телефону"),
  message: z.string().optional(),
});

export type ServiceInput = z.infer<typeof serviceSchema>;
export type DoctorInput = z.infer<typeof doctorSchema>;
export type PromotionInput = z.infer<typeof promotionSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
