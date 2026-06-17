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
import { defaultFaqs } from "@/lib/default-data";
import { contactSchema, type ContactInput } from "@/lib/schemas";

type IconName = "leaf" | "sparkles" | "stethoscope" | "sun";

export type HeroContent = {
  badge: string;
  title: string;
  subtitle: string;
  body: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  imageSrc: string;
  imageAlt: string;
  overlayQuote: string;
  overlaySubtext: string;
};

export type SectionHeadingContent = {
  eyebrow: string;
  title: string;
  description: string;
};

export type BenefitContent = {
  id: string;
  label: string;
  icon: IconName;
};

export type ServiceContent = {
  id: string;
  title: string;
  description: string;
  price: string;
};

export type DoctorContent = {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  photo: string;
  photoAlt: string;
};

export type ReviewContent = {
  id: string;
  name: string;
  city: string;
  text: string;
};

export type ContactContent = {
  eyebrow: string;
  title: string;
  phone: string;
  phoneDisplay: string;
  address: string;
  hours: string;
  nameLabel: string;
  phoneLabel: string;
  messageLabel: string;
  submitLabel: string;
};

export type FooterContent = {
  businessName: string;
  tagline: string;
  addressLine1: string;
  addressLine2: string;
  addressLine3: string;
  phone: string;
  phoneDisplay: string;
  hours: string;
};

export type LandingPageContent = {
  hero: HeroContent;
  about: {
    eyebrow: string;
    title: string;
    body: string;
    benefits: BenefitContent[];
  };
  services: {
    heading: SectionHeadingContent;
    items: ServiceContent[];
  };
  doctors: {
    heading: SectionHeadingContent;
    items: DoctorContent[];
  };
  reviews: {
    heading: SectionHeadingContent;
    items: ReviewContent[];
  };
  contact: ContactContent;
  footer: FooterContent;
};

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: "easeOut" as const },
};

const benefitIcons = {
  leaf: Leaf,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  sun: SunMedium,
};

export function LandingPage({ content }: { content: LandingPageContent }) {
  const { hero, about, services, doctors, reviews, contact, footer } = content;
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
          name: footer.businessName,
          description: footer.tagline || hero.body,
          telephone: contact.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: contact.address,
            addressCountry: "UA",
          },
          openingHours: contact.hours,
        },
        {
          "@type": "FAQPage",
          mainEntity: defaultFaqs.map((faq) => ({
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
    [contact.address, contact.hours, contact.phone, footer.businessName, footer.tagline, hero.body],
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
              src="https://www.image2url.com/r2/default/images/1778408721706-e499d2cd-e506-4d03-b096-4db03d65eece.jpg"
              alt=""
              className="h-full w-full rounded-md object-cover"
            />
          </a>
          <div className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#services" className="hover:text-pine dark:hover:text-cream">
              Послуги
            </a>
            <a href="#doctors" className="hover:text-pine dark:hover:text-cream">
              Лікарі
            </a>
            <a href="#reviews" className="hover:text-pine dark:hover:text-cream">
              Відгуки
            </a>
            <a href="#faq" className="hover:text-pine dark:hover:text-cream">
              FAQ
            </a>
            <a href="#contact" className="hover:text-pine dark:hover:text-cream">
              Контакти
            </a>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild className="hidden sm:inline-flex">
              <a href="#contact">Запис</a>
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
              {hero.badge}
            </p>
            <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-tight text-pine dark:text-cream md:text-7xl">
              {hero.title}
            </h1>
            <h2 className="mt-4 text-xl text-muted-foreground">
              {hero.subtitle}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              {hero.body}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href="#contact">
                  {hero.primaryButtonText}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#services">{hero.secondaryButtonText}</a>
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
                src={hero.imageSrc}
                alt={hero.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-lg border bg-pine/92 p-5 shadow-soft backdrop-blur sm:left-6 sm:right-6">
              <p className="font-serif text-2xl text-cream">
                {hero.overlayQuote}
              </p>
              <p className="mt-2 text-sm text-cream/80">
                {hero.overlaySubtext}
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
              {about.eyebrow}
            </p>
            <h2 className="font-serif text-4xl font-semibold text-pine dark:text-cream md:text-5xl">
              {about.title}
            </h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              {about.body}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {about.benefits.map(({ id, label, icon }) => {
              const Icon = benefitIcons[icon] || Sparkles;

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
            eyebrow={services.heading.eyebrow}
            title={services.heading.title}
            description={services.heading.description}
          />
          <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.items.map((service) => (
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
          eyebrow={doctors.heading.eyebrow}
          title={doctors.heading.title}
          description={doctors.heading.description}
        />
        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {doctors.items.map((doctor) => (
            <motion.article
              key={doctor.id}
              {...fadeUp}
              className="flex h-full flex-col overflow-hidden rounded-lg border bg-card shadow-soft"
            >
              <img
                src={doctor.photo}
                alt={doctor.photoAlt}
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
                  {doctor.experience}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="reviews" className="bg-cream/70 py-20 dark:bg-secondary/30">
        <div className="container">
          <SectionHeading
            eyebrow={reviews.heading.eyebrow}
            title={reviews.heading.title}
            description={reviews.heading.description}
          />
          <div className="grid items-stretch gap-5 md:grid-cols-3">
            {reviews.items.map((review) => (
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
          eyebrow="Питання"
          title="FAQ"
          description="Відповіді на найчастіші питання перед першим візитом до центру Яо Ван."
        />
        <div className="mx-auto grid max-w-4xl gap-3">
          {defaultFaqs.map((faq) => (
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
            {contact.eyebrow}
          </p>
          <h2 className="font-serif text-4xl font-semibold text-pine dark:text-cream md:text-5xl">
            {contact.title}
          </h2>
          <div className="mt-8 grid gap-4 text-muted-foreground">
            <a href={`tel:${contact.phone}`} className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-gold" />
              {contact.phoneDisplay}
            </a>
            <p className="flex items-center gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-gold" />
              {contact.address}
            </p>
            <p className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 shrink-0 text-gold" />
              {contact.hours}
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
              <Label htmlFor="name">{contact.nameLabel}</Label>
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
              <Label htmlFor="phone">{contact.phoneLabel}</Label>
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
              <Label htmlFor="message">{contact.messageLabel}</Label>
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
              {contact.submitLabel}
            </Button>
          </div>
        </motion.form>
      </section>

      <footer className="border-t bg-pine py-10 text-cream">
        <div className="container grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-serif text-3xl font-semibold">
              {footer.businessName}
            </p>
            <p className="mt-3 text-cream/70">{footer.tagline}</p>
          </div>
          <p className="text-cream/80">
            {footer.addressLine1}
            <br />
            {footer.addressLine2}
            <br />
            {footer.addressLine3}
            <br />
            {footer.phoneDisplay || footer.phone}
          </p>
          <p className="whitespace-pre-line text-cream/80">{footer.hours}</p>
        </div>
      </footer>
    </main>
  );
}
