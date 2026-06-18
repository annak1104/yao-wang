import { LandingPage } from "@/components/landing/landing-page";
import {
  defaultHomePageContent,
  defaultSiteSettings,
} from "@/lib/default-data";
import { client } from "@/sanity/client";
import { HOME_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/queries";
import type { HomePageContent, SiteSettings } from "@/types";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

function mergeSection<T extends Record<string, unknown>>(fallback: T, value?: Partial<T> | null): T {
  return {
    ...fallback,
    ...Object.fromEntries(
      Object.entries(value ?? {}).filter(([, entryValue]) => entryValue !== null && entryValue !== undefined),
    ),
  } as T;
}

function mergeHomePage(value?: Partial<HomePageContent> | null): HomePageContent {
  return {
    ...defaultHomePageContent,
    ...value,
    seo: mergeSection(defaultHomePageContent.seo, value?.seo),
    hero: mergeSection(defaultHomePageContent.hero, value?.hero),
    about: {
      ...mergeSection(defaultHomePageContent.about, value?.about),
      principles: value?.about?.principles?.length
        ? value.about.principles
        : defaultHomePageContent.about.principles,
    },
    services: {
      ...mergeSection(defaultHomePageContent.services, value?.services),
      items: value?.services?.items?.length
        ? value.services.items
        : defaultHomePageContent.services.items,
    },
    doctors: {
      ...mergeSection(defaultHomePageContent.doctors, value?.doctors),
      items: value?.doctors?.items?.length
        ? value.doctors.items
        : defaultHomePageContent.doctors.items,
    },
    reviews: {
      ...mergeSection(defaultHomePageContent.reviews, value?.reviews),
      items: value?.reviews?.items?.length ? value.reviews.items : defaultHomePageContent.reviews.items,
    },
    faq: {
      ...mergeSection(defaultHomePageContent.faq, value?.faq),
      items: value?.faq?.items?.length ? value.faq.items : defaultHomePageContent.faq.items,
    },
    contact: mergeSection(defaultHomePageContent.contact, value?.contact),
  };
}

function mergeSiteSettings(value?: Partial<SiteSettings> | null): SiteSettings {
  return {
    ...defaultSiteSettings,
    ...value,
    navigation: value?.navigation?.length ? value.navigation : defaultSiteSettings.navigation,
    headerCta: mergeSection(defaultSiteSettings.headerCta, value?.headerCta),
    business: mergeSection(defaultSiteSettings.business, value?.business),
    footer: mergeSection(defaultSiteSettings.footer, value?.footer),
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const homePage = await client
    .withConfig({ useCdn: false })
    .fetch<Partial<HomePageContent> | null>(HOME_PAGE_QUERY);
  const content = mergeHomePage(homePage);

  return {
    title: content.seo.title,
    description: content.seo.description,
    keywords: content.seo.keywords,
  };
}

export default async function Home() {
  const [homePage, siteSettings] = await Promise.all([
    client.withConfig({ useCdn: false }).fetch<Partial<HomePageContent> | null>(HOME_PAGE_QUERY),
    client.withConfig({ useCdn: false }).fetch<Partial<SiteSettings> | null>(SITE_SETTINGS_QUERY),
  ]);

  return (
    <LandingPage
      content={mergeHomePage(homePage)}
      siteSettings={mergeSiteSettings(siteSettings)}
    />
  );
}
