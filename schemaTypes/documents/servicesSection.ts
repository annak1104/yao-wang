import { BlockElementIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const servicesSection = defineType({
  name: "servicesSection",
  title: "Секція «Послуги» (заголовок)",
  type: "document",
  icon: BlockElementIcon,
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
        title: title || "Послуги",
        subtitle: eyebrow || "Заголовок секції послуг",
      };
    },
  },
});
