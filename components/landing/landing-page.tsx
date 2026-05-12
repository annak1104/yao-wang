"use client";

import { useUser } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Leaf,
  MapPin,
  Phone,
  Sparkles,
  Stethoscope,
  SunMedium,
} from "lucide-react";
import { useForm } from "react-hook-form";
import Link from "next/link";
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
import { ThemeToggle } from "@/components/theme-toggle";
import { SectionHeading } from "@/components/landing/section-heading";
import { isAdminMetadata } from "@/lib/admin-auth";
import { contactSchema, type ContactInput } from "@/lib/schemas";
import { useYaoWangStore } from "@/lib/store";

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: "easeOut" as const },
};

export function LandingPage() {
  const { services, doctors, promotions } = useYaoWangStore();
  const { toast } = useToast();
  const { user } = useUser();
  const isAdmin = isAdminMetadata(user?.publicMetadata);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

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
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-rice/85 backdrop-blur dark:bg-background/80">
        <nav
          className="container flex h-16 items-center justify-between"
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            className="font-serif text-2xl w-12 h-12 font-semibold text-pine dark:text-cream"
          >
            <img
              src="https://www.image2url.com/r2/default/images/1778408721706-e499d2cd-e506-4d03-b096-4db03d65eece.jpg"
              alt="Логотип Яо Ван"
              className="h-full rounded-md w-full object-cover"
            />
          </Link>
          <div className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a
              href="#services"
              className="hover:text-pine dark:hover:text-cream"
            >
              Послуги
            </a>
            <a
              href="#doctors"
              className="hover:text-pine dark:hover:text-cream"
            >
              Лікарі
            </a>
            <a
              href="#contact"
              className="hover:text-pine dark:hover:text-cream"
            >
              Контакти
            </a>
            {isAdmin ? (
              <Link
                href="/admin"
                className="hover:text-pine dark:hover:text-cream"
              >
                Адмін
              </Link>
            ) : null}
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
              <Sparkles className="h-4 w-4" /> Цілісне зцілення, баланс,
              природна терапія
            </p>
            <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-tight text-pine dark:text-cream md:text-7xl">
              Яо Ван - Центр традиційної китайської медицини
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Спокійний центр акупунктури, фітотерапії, масажу Туй На та
              діагностики, заснований на балансі інь-ян і уважному сучасному
              догляді.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href="#contact">
                  Записатися на консультацію <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#services">Переглянути послуги</a>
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
                src="https://www.image2url.com/r2/default/images/1778396121971-109cb289-467e-45b5-bacf-f7a8c57ce8db.webp"
                alt="Інгредієнти китайської фітотерапії на спокійному лікувальному столі"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-lg border bg-card/92 p-5 shadow-soft backdrop-blur">
              <p className="font-serif text-2xl text-cream dark:text-cream">
                Ці рухається там, де є уважна турбота.
              </p>
              <p className="mt-2 text-sm text-cream">
                Плани лікування за пульсом для тіла, розуму та сезону.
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
              Філософія
            </p>
            <h2 className="font-serif text-4xl font-semibold text-pine dark:text-cream md:text-5xl">
              Баланс як щоденна практика
            </h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              Ми працюємо з інь-ян, потоком меридіанів і конституційними
              особливостями, щоб допомогти тілу повернутися до власного ритму.
              Кожен візит поєднує традиційну діагностику з практичними порадами
              щодо сну, харчування, руху та відновлення.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Інь-Ян", Icon: SunMedium },
              { label: "Потік енергії", Icon: Leaf },
              { label: "Діагностика", Icon: Stethoscope },
            ].map(({ label, Icon }) => (
              <Card
                key={String(label)}
                className="bg-card/80 p-6 text-center shadow-soft"
              >
                <Icon className="mx-auto h-8 w-8 text-gold" />
                <p className="mt-4 font-serif text-2xl text-pine dark:text-cream">
                  {String(label)}
                </p>
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="services" className="bg-cream/70 py-20 dark:bg-secondary/30">
        <div className="container">
          <SectionHeading
            eyebrow="Терапії"
            title="Послуги"
            description="Сфокусовані терапії відповідно до вашого тіла, сезону та цілей догляду."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <motion.div key={service.id} {...fadeUp}>
                <Card className="h-full shadow-soft">
                  <CardHeader>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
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
          eyebrow="Фахівці"
          title="Лікарі"
          description="Досвідчені практики з глибокою основою у традиційній китайській медицині."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {doctors.map((doctor) => (
            <motion.article
              key={doctor.id}
              {...fadeUp}
              className="overflow-hidden rounded-lg border bg-card shadow-soft"
            >
              <img
                src={doctor.photo}
                alt={doctor.name}
                className="h-72 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-serif text-2xl font-semibold text-pine dark:text-cream">
                  {doctor.name}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {doctor.specialization}
                </p>
                <p className="mt-4 text-sm font-medium text-gold">
                  {doctor.experience} досвіду
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-cream/70 py-20 dark:bg-secondary/30">
        <div className="container">
          <SectionHeading
            eyebrow="Новини"
            title="Акції та новини"
            description="Сезонні поради, оновлення центру та спеціальні пропозиції."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {promotions.map((promotion) => (
              <motion.div key={promotion.id} {...fadeUp}>
                <Card className="h-full shadow-soft">
                  <CardHeader>
                    <CardDescription>
                      {new Date(promotion.date).toLocaleDateString("uk-UA")}
                    </CardDescription>
                    <CardTitle>{promotion.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {promotion.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="container grid gap-10 py-20 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <motion.div {...fadeUp}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-gold">
            Консультація
          </p>
          <h2 className="font-serif text-4xl font-semibold text-pine dark:text-cream md:text-5xl">
            Зробіть спокійний перший крок
          </h2>
          <div className="mt-8 grid gap-4 text-muted-foreground">
            <a href="tel:+380501013879" className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-gold" />
              +380 50 101 38 79
            </a>{" "}
            <p className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-gold" /> вулиця Данила Галицького,
              14, м. Луцьк
            </p>
            <p className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-gold" /> Пн-Пт, 9:00-19:00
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
              Надіслати запит
            </Button>
          </div>
        </motion.form>
      </section>

      <footer className="border-t bg-pine py-10 text-cream">
        <div className="container grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-serif text-3xl font-semibold">Яо Ван</p>
            <p className="mt-3 text-cream/70">
              Центр традиційної китайської медицини
            </p>
          </div>
          <p className="text-cream/80">
            вулиця Данила Галицького, 14
            <br />
            Луцьк, Волинська область
            <br />
            +38 050 101 3879
          </p>
          <p className="whitespace-pre-line text-cream/80">
            Понеділок-п'ятниця: 9:00-19:00{"\n"}Субота: зачинено{"\n"}Неділя:
            зачинено
          </p>
        </div>
      </footer>
    </main>
  );
}
