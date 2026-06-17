import { defineField, defineType } from "sanity";

export const localizedString = defineType({
  name: "localizedString",
  title: "Двомовний текст (короткий)",
  type: "object",
  fields: [
    defineField({
      name: "uk",
      title: "Українська",
      type: "string",
      validation: (rule) => rule.required().error("Заповніть український текст"),
    }),
    defineField({
      name: "en",
      title: "English",
      type: "string",
      description: "English translation shown when the site language is EN.",
    }),
  ],
  preview: {
    select: { uk: "uk", en: "en" },
    prepare({ uk, en }) {
      return {
        title: uk || en || "Порожньо",
        subtitle: en ? `EN: ${en}` : "Без англійського перекладу",
      };
    },
  },
});
