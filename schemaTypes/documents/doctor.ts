import { UsersIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const doctor = defineType({
  name: "doctor",
  title: "Лікар",
  type: "document",
  icon: UsersIcon,
  fields: [
    defineField({
      name: "name",
      title: "Ім'я лікаря",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "specialization",
      title: "Спеціалізація",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "experience",
      title: "Досвід",
      type: "localizedString",
      description: "Повний текст для сайту, наприклад: «18 років досвіду».",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "photo",
      title: "Фото",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "photoAlt",
      title: "Опис фото (alt)",
      type: "localizedString",
    }),
    defineField({
      name: "sortOrder",
      title: "Порядок відображення",
      type: "number",
      description: "Менше число — вище у списку.",
      initialValue: 0,
      validation: (rule) => rule.required().min(0),
    }),
  ],
  orderings: [
    {
      title: "Порядок відображення",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "name.uk",
      subtitle: "specialization.uk",
      media: "photo",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Лікар",
        subtitle,
        media,
      };
    },
  },
});
