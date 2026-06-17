import { SearchIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const seoSettings = defineType({
  name: "seoSettings",
  title: "SEO",
  type: "document",
  icon: SearchIcon,
  fields: [
    defineField({
      name: "title",
      title: "Заголовок сторінки (title)",
      type: "localizedString",
      description: "Відображається у вкладці браузера та результатах пошуку.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Опис сторінки (meta description)",
      type: "localizedText",
      description: "Короткий опис сайту для пошукових систем.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "keywordsUk",
      title: "Ключові слова (українська)",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      description: "Ключові слова для української версії сайту.",
    }),
    defineField({
      name: "keywordsEn",
      title: "Keywords (English)",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      description: "Keywords for the English version of the site.",
    }),
    defineField({
      name: "favicon",
      title: "Favicon",
      type: "image",
      description: "Іконка сайту у вкладці браузера.",
    }),
    defineField({
      name: "ogImage",
      title: "Зображення для соцмереж (Open Graph)",
      type: "image",
      options: { hotspot: true },
      description: "Зображення, яке показується при поширенні посилання у соцмережах.",
    }),
  ],
  preview: {
    select: { title: "title.uk", media: "ogImage" },
    prepare({ title, media }) {
      return {
        title: title || "SEO",
        subtitle: "Налаштування пошукової оптимізації",
        media,
      };
    },
  },
});
