import { MenuIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const navigation = defineType({
  name: "navigation",
  title: "Навігація",
  type: "document",
  icon: MenuIcon,
  fields: [
    defineField({
      name: "logo",
      title: "Логотип",
      type: "image",
      options: { hotspot: true },
      description: "Зображення логотипу у шапці сайту.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logoAlt",
      title: "Опис логотипу (alt)",
      type: "localizedString",
      description: "Короткий опис для доступності, наприклад: «Яо Ван — на головну».",
    }),
    defineField({
      name: "links",
      title: "Пункти меню",
      type: "array",
      of: [defineArrayMember({ type: "navLink" })],
      description: "Посилання у верхньому меню сайту.",
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "ctaLabel",
      title: "Текст кнопки «Запис»",
      type: "localizedString",
      description: "Кнопка заклику до дії у шапці сайту.",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { media: "logo", cta: "ctaLabel.uk" },
    prepare({ media, cta }) {
      return {
        title: "Навігація",
        subtitle: cta ? `CTA: ${cta}` : "Меню та логотип",
        media,
      };
    },
  },
});
