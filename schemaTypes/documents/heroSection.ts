import { HomeIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const heroSection = defineType({
  name: "heroSection",
  title: "Головний екран",
  type: "document",
  icon: HomeIcon,
  fields: [
    defineField({
      name: "badge",
      title: "Мітка над заголовком",
      type: "localizedString",
      description: "Короткий рядок у верхній частині головного екрану.",
    }),
    defineField({
      name: "headline",
      title: "Головний заголовок (H1)",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subheadline",
      title: "Підзаголовок (H2)",
      type: "localizedString",
    }),
    defineField({
      name: "body",
      title: "Основний текст",
      type: "localizedText",
    }),
    defineField({
      name: "primaryCta",
      title: "Головна кнопка",
      type: "localizedString",
      description: "Текст основної кнопки заклику до дії.",
    }),
    defineField({
      name: "secondaryCta",
      title: "Додаткова кнопка",
      type: "localizedString",
      description: "Текст другої кнопки на головному екрані.",
    }),
    defineField({
      name: "image",
      title: "Головне зображення",
      type: "image",
      options: { hotspot: true },
      description: "Велике зображення праворуч на головному екрані.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imageAlt",
      title: "Опис зображення (alt)",
      type: "localizedString",
      description: "Короткий опис зображення для доступності та SEO.",
    }),
    defineField({
      name: "overlayQuote",
      title: "Цитата на зображенні",
      type: "localizedString",
    }),
    defineField({
      name: "overlaySubtext",
      title: "Підпис під цитатою",
      type: "localizedString",
    }),
  ],
  preview: {
    select: { title: "headline.uk", media: "image" },
    prepare({ title, media }) {
      return {
        title: title || "Головний екран",
        subtitle: "Hero section",
        media,
      };
    },
  },
});
