import { UsersIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const doctorsSection = defineType({
  name: "doctorsSection",
  title: "Секція «Лікарі» (заголовок)",
  type: "document",
  icon: UsersIcon,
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
        title: title || "Лікарі",
        subtitle: eyebrow || "Заголовок секції лікарів",
      };
    },
  },
});
