import { defineField, defineType } from "sanity";

export const localizedText = defineType({
  name: "localizedText",
  title: "Двомовний текст (довгий)",
  type: "object",
  fields: [
    defineField({
      name: "uk",
      title: "Українська",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().error("Заповніть український текст"),
    }),
    defineField({
      name: "en",
      title: "English",
      type: "text",
      rows: 4,
      description: "English translation shown when the site language is EN.",
    }),
  ],
  preview: {
    select: { uk: "uk", en: "en" },
    prepare({ uk, en }) {
      const preview = uk || en || "Порожньо";
      return {
        title: preview.length > 60 ? `${preview.slice(0, 60)}…` : preview,
        subtitle: en ? "Є англійський переклад" : "Без англійського перекладу",
      };
    },
  },
});
