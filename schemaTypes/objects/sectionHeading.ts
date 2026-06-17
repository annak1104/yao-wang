import { defineField, defineType } from "sanity";

export const sectionHeading = defineType({
  name: "sectionHeading",
  title: "Заголовок секції",
  type: "object",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Мітка над заголовком",
      type: "localizedString",
      description: "Невеликий текст у верхньому регістрі над основним заголовком.",
    }),
    defineField({
      name: "title",
      title: "Заголовок секції",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Опис секції",
      type: "localizedText",
      description: "Короткий вступний текст під заголовком.",
    }),
  ],
  preview: {
    select: { title: "title.uk", eyebrow: "eyebrow.uk" },
    prepare({ title, eyebrow }) {
      return {
        title: title || "Заголовок секції",
        subtitle: eyebrow || undefined,
      };
    },
  },
});
