import { StarIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const advantagesSection = defineType({
  name: "advantagesSection",
  title: "Секція «Переваги» (заголовок)",
  type: "document",
  icon: StarIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Заголовок секції",
      type: "sectionHeading",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "heading.title.uk", eyebrow: "heading.eyebrow.uk" },
    prepare({ title, eyebrow }) {
      return {
        title: title || "Переваги",
        subtitle: eyebrow || "Заголовок секції переваг",
      };
    },
  },
});
