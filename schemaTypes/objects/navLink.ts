import { defineField, defineType } from "sanity";

export const navLink = defineType({
  name: "navLink",
  title: "Пункт меню",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Назва пункту",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "Посилання",
      type: "string",
      description: "Якір на сторінці (наприклад, #services) або повний URL.",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "label.uk", subtitle: "href" },
    prepare({ title, subtitle }) {
      return {
        title: title || "Пункт меню",
        subtitle,
      };
    },
  },
});
