import { SparklesIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const advantage = defineType({
  name: "advantage",
  title: "Перевага",
  type: "document",
  icon: SparklesIcon,
  fields: [
    defineField({
      name: "label",
      title: "Назва переваги",
      type: "localizedString",
      description: "Коротка назва, наприклад: «Інь-Ян», «Потік енергії».",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "icon",
      title: "Іконка",
      type: "string",
      description: "Візуальна іконка на сайті. Розробник зіставляє це значення з іконкою.",
      options: {
        list: [
          { title: "Сонце (Інь-Ян)", value: "sun" },
          { title: "Листок (Потік енергії)", value: "leaf" },
          { title: "Стетоскоп (Діагностика)", value: "stethoscope" },
          { title: "Іскри", value: "sparkles" },
        ],
        layout: "radio",
      },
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
    select: { title: "label.uk", icon: "icon", sortOrder: "sortOrder" },
    prepare({ title, icon, sortOrder }) {
      return {
        title: title || "Перевага",
        subtitle: [icon, sortOrder !== undefined ? `#${sortOrder}` : null]
          .filter(Boolean)
          .join(" · "),
      };
    },
  },
});
