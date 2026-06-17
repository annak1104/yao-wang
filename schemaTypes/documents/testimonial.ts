import { UsersIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Відгук",
  type: "document",
  icon: UsersIcon,
  fields: [
    defineField({
      name: "name",
      title: "Ім'я пацієнта",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "city",
      title: "Місто",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "text",
      title: "Текст відгуку",
      type: "localizedText",
      validation: (rule) => rule.required(),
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
    select: { title: "name.uk", city: "city.uk", text: "text.uk", sortOrder: "sortOrder" },
    prepare({ title, city, text, sortOrder }) {
      const excerpt = text ? (text.length > 50 ? `${text.slice(0, 50)}…` : text) : "";
      return {
        title: title || "Відгук",
        subtitle: [city, excerpt, sortOrder !== undefined ? `#${sortOrder}` : null]
          .filter(Boolean)
          .join(" · "),
      };
    },
  },
});
