import { CommentIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const testimonialsSection = defineType({
  name: "testimonialsSection",
  title: "Секція «Відгуки» (заголовок)",
  type: "document",
  icon: CommentIcon,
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
        title: title || "Відгуки",
        subtitle: eyebrow || "Заголовок секції відгуків",
      };
    },
  },
});
