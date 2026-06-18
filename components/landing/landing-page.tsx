"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Leaf,
  MapPin,
  Phone,
  Quote,
  Sparkles,
  Stethoscope,
  SunMedium,
} from "lucide-react";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { SectionHeading } from "@/components/landing/section-heading";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toaster";
import { contactSchema, type ContactInput } from "@/lib/schemas";
import { urlForImage } from "@/sanity/image";
import type { EditableImage, HomePageContent, SanityImageValue, SiteSettings } from "@/types";

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: "easeOut" as const },
};

const principleIcons = {
  sun: SunMedium,
  leaf: Leaf,
  stethoscope: Stethoscope,
};

type ImageSourceValue = EditableImage & {
  logo?: SanityImageValue;
  logoUrl?: string;
};

function imageSrc(value: ImageSourceValue) {
  const image = value.image || value.logo;

  if (image?.asset) {
    return urlForImage(image).url();
  }

  if ("imageUrl" in value && value.imageUrl) {
    return value.imageUrl;
  }

  if ("logoUrl" in value && value.logoUrl) {
    return value.logoUrl;
  }

  return "";
}

type LandingPageProps = {
  content: HomePageContent;
  siteSettings: SiteSettings;
};

export function LandingPage({ content, siteSettings }: LandingPageProps) {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const structuredData = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalBusiness",
          name: siteSettings.title,
          description: siteSettings.description,
          telephone: siteSettings.business.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: siteSettings.business.streetAddress,
            addressLocality: siteSettings.business.city,
            addressCountry: siteSettings.business.country,
          },
          openingHours: siteSettings.business.openingHours,
        },
        {
          "@type": "FAQPage",
          mainEntity: content.faq.items.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
      ],
    }),
    [content.faq.items, siteSettings],
  );

  async function onSubmit(values: ContactInput) {
    const response = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      toast({
        title: "Не вдалося надіслати запит",
        description: "Спробуйте ще раз або зателефонуйте нам.",
      });
      return;
    }

    toast({
      title: "Запит на консультацію надіслано",
      description: "Ми скоро зв'яжемося з вами.",
    });
    reset();
  }

  return (
    <main className="min-h-screen overflow-hidden bg-rice text-ink dark:bg-background dark:text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-rice/85 backdrop-blur dark:bg-background/80">
        <nav
          className="container flex h-16 items-center justify-between"
          aria-label="Primary navigation"
        >
          <a
            href="/"
            className="block h-12 w-12 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Яо Ван - на головну"
          >
            <img
              src={imageSrc(siteSettings)}
              alt={siteSettings.logo?.alt || ""}
              className="h-full w-full rounded-md object-cover"
            />
          </a>
          <div className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            {siteSettings.navigation.map((item) => (
              <a
                key={item.id || item.href}
                href={item.href}
                className="hover:text-pine dark:hover:text-cream"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild className="hidden sm:inline-flex">
              <a href={siteSettings.headerCta.href}>{siteSettings.headerCta.label}</a>
            </Button>
          </div>
        </nav>
      </header>

      <section className="oriental-pattern bamboo-lines relative min-h-[92vh] pt-28">
        <div className="absolute inset-0 bg-gradient-to-br from-rice via-cream/80 to-[#e3d5ba]/70 dark:from-background dark:via-pine/60 dark:to-background" />
        <div className="container relative grid min-h-[calc(92vh-7rem)] items-center gap-10 pb-14 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-card/70 px-4 py-2 text-sm text-gold shadow-sm">
              <Sparkles className="h-4 w-4 shrink-0" />
              {content.hero.badge}
            </p>
            <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-tight text-pine dark:text-cream md:text-7xl">
              {content.hero.title}
            </h1>
            <h2 className="mt-4 text-xl text-muted-foreground">
              {content.hero.subtitle}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              {content.hero.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={content.hero.primaryCta.href}>
                  {content.hero.primaryCta.label}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={content.hero.secondaryCta.href}>{content.hero.secondaryCta.label}</a>
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-gold/25 bg-card shadow-soft">
              <img
                src={imageSrc(content.hero)}
                alt={content.hero.image?.alt || content.hero.imageAlt || ""}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-lg border bg-pine/92 p-5 shadow-soft backdrop-blur sm:left-6 sm:right-6">
              <p className="font-serif text-2xl text-cream">
                {content.hero.quote.text}
              </p>
              <p className="mt-2 text-sm text-cream/80">
                {content.hero.quote.description}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="container py-20">
        <motion.div
          {...fadeUp}
          className="grid items-center gap-10 md:grid-cols-2"
        >
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-gold">
              {content.about.eyebrow}
            </p>
            <h2 className="font-serif text-4xl font-semibold text-pine dark:text-cream md:text-5xl">
              {content.about.title}
            </h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              {content.about.body}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {content.about.principles.map(({ id, label, icon }) => {
              const Icon = principleIcons[icon] || Leaf;
              return (
              <Card
                key={id}
                className="bg-card/80 p-6 text-center shadow-soft"
              >
                <Icon className="mx-auto h-8 w-8 text-gold" />
                <p className="mt-4 font-serif text-2xl text-pine dark:text-cream">
                  {label}
                </p>
              </Card>
              );
            })}
          </div>
        </motion.div>
      </section>

      <section id="services" className="bg-cream/70 py-20 dark:bg-secondary/30">
        <div className="container">
          <SectionHeading
            eyebrow={content.services.eyebrow}
            title={content.services.title}
            description={content.services.description}
          />
          <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
            {content.services.items.map((service) => (
              <motion.div key={service.id} {...fadeUp} className="h-full">
                <Card className="flex h-full flex-col shadow-soft">
                  <CardHeader className="grow">
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription className="leading-6">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <p className="text-2xl font-semibold text-gold">
                      {service.price}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="doctors" className="container py-20">
        <SectionHeading
          eyebrow={content.doctors.eyebrow}
          title={content.doctors.title}
          description={content.doctors.description}
        />
        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {content.doctors.items.map((doctor) => (
            <motion.article
              key={doctor.id}
              {...fadeUp}
              className="flex h-full flex-col overflow-hidden rounded-lg border bg-card shadow-soft"
            >
              <img
                src={imageSrc(doctor) || doctor.photo}
                alt={doctor.image?.alt || doctor.imageAlt || doctor.name}
                className="h-72 w-full object-cover"
              />
              <div className="flex grow flex-col p-6">
                <h3 className="font-serif text-2xl font-semibold text-pine dark:text-cream">
                  {doctor.name}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {doctor.specialization}
                </p>
                <p className="mt-auto pt-4 text-sm font-medium text-gold">
                  {doctor.experience} досвіду
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="reviews" className="bg-cream/70 py-20 dark:bg-secondary/30">
        <div className="container">
          <SectionHeading
            eyebrow={content.reviews.eyebrow}
            title={content.reviews.title}
            description={content.reviews.description}
          />
          <div className="grid items-stretch gap-5 md:grid-cols-3">
            {content.reviews.items.map((review) => (
              <motion.article key={review.id} {...fadeUp} className="h-full">
                <Card className="flex h-full flex-col shadow-soft">
                  <CardHeader className="grow">
                    <Quote className="mb-3 h-7 w-7 text-gold" />
                    <CardDescription className="text-base leading-7">
                      {review.text}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <p className="font-serif text-2xl font-semibold text-pine dark:text-cream">
                      {review.name}
                    </p>
                    <p className="text-sm text-muted-foreground">{review.city}</p>
                  </CardContent>
                </Card>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="container py-20">
        <SectionHeading
          eyebrow={content.faq.eyebrow}
          title={content.faq.title}
          description={content.faq.description}
        />
        <div className="mx-auto grid max-w-4xl gap-3">
          {content.faq.items.map((faq) => (
            <motion.details
              key={faq.id}
              {...fadeUp}
              className="group rounded-lg border bg-card p-5 shadow-soft"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-semibold text-pine dark:text-cream">
                <span>{faq.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-gold transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-4 leading-7 text-muted-foreground">{faq.answer}</p>
            </motion.details>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="container grid gap-10 py-20 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <motion.div {...fadeUp}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-gold">
            {content.contact.eyebrow}
          </p>
          <h2 className="font-serif text-4xl font-semibold text-pine dark:text-cream md:text-5xl">
            {content.contact.title}
          </h2>
          <div className="mt-8 grid gap-4 text-muted-foreground">
            <a href={siteSettings.business.phoneHref} className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-gold" />
              {siteSettings.business.phone}
            </a>
            <p className="flex items-center gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-gold" />
              {siteSettings.business.streetAddress}, м. {siteSettings.business.city}
            </p>
            <p className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 shrink-0 text-gold" />
              {siteSettings.business.displayHours}
            </p>
          </div>
        </motion.div>
        <motion.form
          {...fadeUp}
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-lg border bg-card p-6 shadow-soft"
        >
          <div className="grid gap-5">
            <div className="grid gap-2">
              <Label htmlFor="name">Ім'я</Label>
              <Input
                id="name"
                {...register("name")}
                aria-invalid={!!errors.name}
              />
              {errors.name ? (
                <p className="text-sm text-destructive">
                  {errors.name.message}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Телефон</Label>
              <Input
                id="phone"
                {...register("phone")}
                aria-invalid={!!errors.phone}
              />
              {errors.phone ? (
                <p className="text-sm text-destructive">
                  {errors.phone.message}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Повідомлення</Label>
              <Textarea
                id="message"
                {...register("message")}
                aria-invalid={!!errors.message}
              />
              {errors.message ? (
                <p className="text-sm text-destructive">
                  {errors.message.message}
                </p>
              ) : null}
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {content.contact.submitLabel}
            </Button>
          </div>
        </motion.form>
      </section>

      <footer className="border-t bg-pine py-10 text-cream">
        <div className="container grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-serif text-3xl font-semibold">{siteSettings.footer.title}</p>
            <p className="mt-3 text-cream/70">
              {siteSettings.footer.description}
            </p>
          </div>
          <p className="whitespace-pre-line text-cream/80">{siteSettings.footer.address}</p>
          <p className="whitespace-pre-line text-cream/80">
            {siteSettings.footer.hours}
          </p>
        </div>
      </footer>
    </main>
  );
}
