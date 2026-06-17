import { DocumentsIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "Послуга",
  type: "document",
  icon: DocumentsIcon,
  fields: [
    defineField({
      name: "title",
      title: "Назва послуги",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Опис послуги",
      type: "localizedText",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "price",
      title: "Ціна",
      type: "localizedString",
      description: "Наприклад: «від 900 грн» або «from 900 UAH».",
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
    select: { title: "title.uk", price: "price.uk", sortOrder: "sortOrder" },
    prepare({ title, price, sortOrder }) {
      return {
        title: title || "Послуга",
        subtitle: [price, sortOrder !== undefined ? `#${sortOrder}` : null]
          .filter(Boolean)
          .join(" · "),
      };
    },
  },
});
