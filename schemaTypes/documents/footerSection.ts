import { PanelLeftIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const footerSection = defineType({
  name: "footerSection",
  title: "Підвал сайту",
  type: "document",
  icon: PanelLeftIcon,
  fields: [
    defineField({
      name: "businessName",
      title: "Назва центру",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Короткий опис",
      type: "localizedText",
      description: "Підпис під назвою центру у підвалі.",
    }),
    defineField({
      name: "addressLine1",
      title: "Адреса (рядок 1)",
      type: "localizedString",
      description: "Вулиця та номер будинку.",
    }),
    defineField({
      name: "addressLine2",
      title: "Адреса (рядок 2)",
      type: "localizedString",
      description: "Місто.",
    }),
    defineField({
      name: "addressLine3",
      title: "Адреса (рядок 3)",
      type: "localizedString",
      description: "Область або регіон.",
    }),
    defineField({
      name: "phone",
      title: "Телефон",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "phoneDisplay",
      title: "Телефон (для відображення)",
      type: "localizedString",
    }),
    defineField({
      name: "hours",
      title: "Години роботи",
      type: "localizedText",
      description: "Повний розклад. Кожен день — окремий рядок.",
    }),
  ],
  preview: {
    select: { title: "businessName.uk", tagline: "tagline.uk" },
    prepare({ title, tagline }) {
      return {
        title: title || "Підвал сайту",
        subtitle: tagline || "Footer",
      };
    },
  },
});
