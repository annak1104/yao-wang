import { MobileDeviceIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const contactSection = defineType({
  name: "contactSection",
  title: "Контакти",
  type: "document",
  icon: MobileDeviceIcon,
  fields: [
    defineField({
      name: "eyebrow",
      title: "Мітка над заголовком",
      type: "localizedString",
      description: "Наприклад: «Консультація».",
    }),
    defineField({
      name: "title",
      title: "Заголовок секції",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "phone",
      title: "Телефон",
      type: "string",
      description: "Номер у міжнародному форматі, наприклад: +380501013879.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "phoneDisplay",
      title: "Телефон (для відображення)",
      type: "localizedString",
      description: "Форматований номер для показу на сайті, наприклад: +380 50 101 38 79.",
    }),
    defineField({
      name: "address",
      title: "Адреса",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hours",
      title: "Години роботи",
      type: "localizedString",
      description: "Короткий рядок, наприклад: «Пн-Пт, 9:00-19:00».",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "formSubmitLabel",
      title: "Текст кнопки форми",
      type: "localizedString",
      description: "Текст кнопки надсилання форми запису.",
    }),
    defineField({
      name: "nameLabel",
      title: "Поле форми: ім'я",
      type: "localizedString",
    }),
    defineField({
      name: "phoneLabel",
      title: "Поле форми: телефон",
      type: "localizedString",
    }),
    defineField({
      name: "messageLabel",
      title: "Поле форми: повідомлення",
      type: "localizedString",
    }),
  ],
  preview: {
    select: { title: "title.uk", phone: "phone" },
    prepare({ title, phone }) {
      return {
        title: title || "Контакти",
        subtitle: phone || "Контактна інформація",
      };
    },
  },
});
