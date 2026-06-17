import type { ComponentType } from "react";
import {
  BlockElementIcon,
  CommentIcon,
  HomeIcon,
  InfoOutlineIcon,
  MenuIcon,
  MobileDeviceIcon,
  PanelLeftIcon,
  SearchIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
} from "@sanity/icons";
import type { StructureBuilder, StructureResolver } from "sanity/structure";

const SINGLETON_TYPES = [
  "heroSection",
  "aboutSection",
  "servicesSection",
  "advantagesSection",
  "testimonialsSection",
  "doctorsSection",
  "contactSection",
  "footerSection",
  "navigation",
  "seoSettings",
] as const;

function createSingleton(
  S: StructureBuilder,
  typeName: (typeof SINGLETON_TYPES)[number],
  title: string,
  icon?: ComponentType,
) {
  return S.listItem()
    .title(title)
    .icon(icon)
    .child(
      S.document()
        .schemaType(typeName)
        .documentId(typeName)
        .title(title),
    );
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Контент сайту")
    .items([
      S.listItem()
        .title("Головна сторінка")
        .icon(HomeIcon)
        .child(
          S.list()
            .title("Головна сторінка")
            .items([
              createSingleton(S, "heroSection", "Головний екран", HomeIcon),
              createSingleton(S, "aboutSection", "Про нас / Філософія", InfoOutlineIcon),
              S.divider(),
              createSingleton(S, "servicesSection", "Послуги — заголовок", BlockElementIcon),
              S.documentTypeListItem("service")
                .title("Послуги — список")
                .icon(BlockElementIcon),
              S.divider(),
              createSingleton(S, "advantagesSection", "Переваги — заголовок", StarIcon),
              S.documentTypeListItem("advantage")
                .title("Переваги — список")
                .icon(SparklesIcon),
              S.divider(),
              createSingleton(
                S,
                "testimonialsSection",
                "Відгуки — заголовок",
                CommentIcon,
              ),
              S.documentTypeListItem("testimonial")
                .title("Відгуки — список")
                .icon(CommentIcon),
              S.divider(),
              createSingleton(S, "doctorsSection", "Лікарі — заголовок", UsersIcon),
              S.documentTypeListItem("doctor")
                .title("Лікарі — список")
                .icon(UsersIcon),
              S.divider(),
              createSingleton(S, "contactSection", "Контакти", MobileDeviceIcon),
              createSingleton(S, "footerSection", "Підвал сайту", PanelLeftIcon),
            ]),
        ),

      S.divider(),

      createSingleton(S, "navigation", "Навігація", MenuIcon),
      createSingleton(S, "seoSettings", "SEO", SearchIcon),

      S.divider(),

      ...S.documentTypeListItems().filter(
        (item) => !SINGLETON_TYPES.includes(item.getId() as (typeof SINGLETON_TYPES)[number]),
      ),
    ]);
