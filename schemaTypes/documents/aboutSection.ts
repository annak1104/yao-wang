import { InfoOutlineIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const aboutSection = defineType({
  name: "aboutSection",
  title: "Про нас / Філософія",
  type: "document",
  icon: InfoOutlineIcon,
  fields: [
    defineField({
      name: "eyebrow",
      title: "Мітка над заголовком",
      type: "localizedString",
      description: "Наприклад: «Філософія».",
    }),
    defineField({
      name: "title",
      title: "Заголовок секції",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Основний текст",
      type: "localizedText",
      description: "Розгорнутий опис підходу центру.",
    }),
  ],
  preview: {
    select: { title: "title.uk", eyebrow: "eyebrow.uk" },
    prepare({ title, eyebrow }) {
      return {
        title: title || "Про нас",
        subtitle: eyebrow || "Філософія центру",
      };
    },
  },
});
