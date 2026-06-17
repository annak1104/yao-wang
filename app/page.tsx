import type { Metadata } from "next";
import { LandingPage, type LandingPageContent } from "@/components/landing/landing-page";
import { urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { homepageQuery, seoQuery } from "@/sanity/lib/queries";
import { getLocalizedValue, type LocalizedValue } from "@/utils/getLocalizedValue";

type SanityImage = Parameters<typeof urlFor>[0];

type SanityHeading = {
  eyebrow?: LocalizedValue;
  title?: LocalizedValue;
  description?: LocalizedValue;
};

type SanityHero = {
  badge?: LocalizedValue;
  headline?: LocalizedValue;
  subheadline?: LocalizedValue;
  body?: LocalizedValue;
  primaryCta?: LocalizedValue;
  secondaryCta?: LocalizedValue;
  image?: SanityImage;
  imageAlt?: LocalizedValue;
  overlayQuote?: LocalizedValue;
  overlaySubtext?: LocalizedValue;
};

type SanityAbout = {
  eyebrow?: LocalizedValue;
  title?: LocalizedValue;
  body?: LocalizedValue;
};

type SanityService = {
  _id?: string;
  title?: LocalizedValue;
  description?: LocalizedValue;
  price?: LocalizedValue;
};

type SanityBenefit = {
  _id?: string;
  label?: LocalizedValue;
  icon?: LandingPageContent["about"]["benefits"][number]["icon"];
};

type SanityDoctor = {
  _id?: string;
  name?: LocalizedValue;
  specialization?: LocalizedValue;
  experience?: LocalizedValue;
  photo?: SanityImage;
  photoAlt?: LocalizedValue;
};

type SanityReview = {
  _id?: string;
  name?: LocalizedValue;
  city?: LocalizedValue;
  text?: LocalizedValue;
};

type SanityContact = {
  eyebrow?: LocalizedValue;
  title?: LocalizedValue;
  phone?: string;
  phoneDisplay?: LocalizedValue;
  address?: LocalizedValue;
  hours?: LocalizedValue;
  formSubmitLabel?: LocalizedValue;
  nameLabel?: LocalizedValue;
  phoneLabel?: LocalizedValue;
  messageLabel?: LocalizedValue;
};

type SanityFooter = {
  businessName?: LocalizedValue;
  tagline?: LocalizedValue;
  addressLine1?: LocalizedValue;
  addressLine2?: LocalizedValue;
  addressLine3?: LocalizedValue;
  phone?: string;
  phoneDisplay?: LocalizedValue;
  hours?: LocalizedValue;
};

type SanitySeo = {
  title?: LocalizedValue;
  description?: LocalizedValue;
  ogImage?: SanityImage;
};

type SanityHomepage = {
  hero?: SanityHero | null;
  about?: SanityAbout | null;
  benefits?: {
    items?: SanityBenefit[];
  } | null;
  services?: {
    section?: { heading?: SanityHeading } | null;
    items?: SanityService[];
  } | null;
  doctors?: {
    section?: { heading?: SanityHeading } | null;
    items?: SanityDoctor[];
  } | null;
  reviews?: {
    section?: { heading?: SanityHeading } | null;
    items?: SanityReview[];
  } | null;
  contact?: SanityContact | null;
  footer?: SanityFooter | null;
};

const locale = "uk";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await sanityFetch({ query: seoQuery });
  const seo = data as SanitySeo | null;
  const title = localized(seo?.title) || undefined;
  const description = localized(seo?.description) || undefined;
  const ogImage = imageUrl(seo?.ogImage, 1200, 630) || undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
  };
}

export default async function Home() {
  const { data } = await sanityFetch({ query: homepageQuery });
  const content = mapHomepageContent(data as SanityHomepage);

  return <LandingPage content={content} />;
}

function mapHomepageContent(data: SanityHomepage): LandingPageContent {
  return {
    hero: {
      badge: localized(data.hero?.badge),
      title: localized(data.hero?.headline),
      subtitle: localized(data.hero?.subheadline),
      body: localized(data.hero?.body),
      primaryButtonText: localized(data.hero?.primaryCta),
      secondaryButtonText: localized(data.hero?.secondaryCta),
      imageSrc: imageUrl(data.hero?.image, 900, 1125),
      imageAlt: localized(data.hero?.imageAlt),
      overlayQuote: localized(data.hero?.overlayQuote),
      overlaySubtext: localized(data.hero?.overlaySubtext),
    },
    about: {
      eyebrow: localized(data.about?.eyebrow),
      title: localized(data.about?.title),
      body: localized(data.about?.body),
      benefits: (data.benefits?.items || []).map((benefit) => ({
        id: benefit._id || localized(benefit.label),
        label: localized(benefit.label),
        icon: benefit.icon || "sparkles",
      })),
    },
    services: {
      heading: mapHeading(data.services?.section?.heading),
      items: (data.services?.items || []).map((service) => ({
        id: service._id || localized(service.title),
        title: localized(service.title),
        description: localized(service.description),
        price: localized(service.price),
      })),
    },
    doctors: {
      heading: mapHeading(data.doctors?.section?.heading),
      items: (data.doctors?.items || []).map((doctor) => {
        const name = localized(doctor.name);

        return {
          id: doctor._id || name,
          name,
          specialization: localized(doctor.specialization),
          experience: localized(doctor.experience),
          photo: imageUrl(doctor.photo, 700, 700),
          photoAlt: localized(doctor.photoAlt) || name,
        };
      }),
    },
    reviews: {
      heading: mapHeading(data.reviews?.section?.heading),
      items: (data.reviews?.items || []).map((review) => ({
        id: review._id || localized(review.name),
        name: localized(review.name),
        city: localized(review.city),
        text: localized(review.text),
      })),
    },
    contact: {
      eyebrow: localized(data.contact?.eyebrow),
      title: localized(data.contact?.title),
      phone: data.contact?.phone || "",
      phoneDisplay: localized(data.contact?.phoneDisplay),
      address: localized(data.contact?.address),
      hours: localized(data.contact?.hours),
      nameLabel: localized(data.contact?.nameLabel),
      phoneLabel: localized(data.contact?.phoneLabel),
      messageLabel: localized(data.contact?.messageLabel),
      submitLabel: localized(data.contact?.formSubmitLabel),
    },
    footer: {
      businessName: localized(data.footer?.businessName),
      tagline: localized(data.footer?.tagline),
      addressLine1: localized(data.footer?.addressLine1),
      addressLine2: localized(data.footer?.addressLine2),
      addressLine3: localized(data.footer?.addressLine3),
      phone: data.footer?.phone || "",
      phoneDisplay: localized(data.footer?.phoneDisplay),
      hours: localized(data.footer?.hours),
    },
  };
}

function mapHeading(heading?: SanityHeading): LandingPageContent["services"]["heading"] {
  return {
    eyebrow: localized(heading?.eyebrow),
    title: localized(heading?.title),
    description: localized(heading?.description),
  };
}

function localized(value: LocalizedValue | undefined) {
  return getLocalizedValue(value, locale);
}

function imageUrl(image: SanityImage | undefined, width: number, height: number) {
  return image ? urlFor(image).width(width).height(height).url() : "";
}
