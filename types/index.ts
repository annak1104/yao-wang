export type Service = {
  id: string;
  title: string;
  description: string;
  price: string;
};

export type Doctor = {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  photo: string;
  image?: SanityImageValue;
  imageUrl?: string;
  imageAlt?: string;
};

export type Review = {
  id: string;
  name: string;
  city: string;
  text: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type LinkItem = {
  id?: string;
  label: string;
  href: string;
};

export type Cta = {
  label: string;
  href: string;
};

export type SanityImageValue = {
  asset?: {
    _id?: string;
    url?: string;
    metadata?: {
      lqip?: string;
      dimensions?: {
        width?: number;
        height?: number;
      };
    };
  };
  alt?: string;
  crop?: unknown;
  hotspot?: unknown;
};

export type EditableImage = {
  image?: SanityImageValue;
  imageUrl?: string;
  imageAlt?: string;
};

export type SectionHeadingContent = {
  eyebrow: string;
  title: string;
  description: string;
};

export type HeroContent = EditableImage & {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  quote: {
    text: string;
    description: string;
  };
};

export type AboutContent = SectionHeadingContent & {
  body: string;
  principles: Array<{
    id: string;
    label: string;
    icon: "sun" | "leaf" | "stethoscope";
  }>;
};

export type DoctorsContent = SectionHeadingContent & {
  items: Doctor[];
};

export type ServicesContent = SectionHeadingContent & {
  items: Service[];
};

export type ReviewsContent = SectionHeadingContent & {
  items: Review[];
};

export type FaqContent = SectionHeadingContent & {
  items: FaqItem[];
};

export type ContactContent = {
  eyebrow: string;
  title: string;
  submitLabel: string;
};

export type HomePageContent = {
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  hero: HeroContent;
  about: AboutContent;
  services: ServicesContent;
  doctors: DoctorsContent;
  reviews: ReviewsContent;
  faq: FaqContent;
  contact: ContactContent;
};

export type SiteSettings = {
  title: string;
  description: string;
  logo?: SanityImageValue;
  logoUrl: string;
  navigation: LinkItem[];
  headerCta: Cta;
  business: {
    phone: string;
    phoneHref: string;
    streetAddress: string;
    city: string;
    region: string;
    country: string;
    openingHours: string;
    displayHours: string;
  };
  footer: {
    title: string;
    description: string;
    address: string;
    hours: string;
  };
};
