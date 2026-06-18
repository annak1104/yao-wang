import type { Doctor, FaqItem, HomePageContent, Review, Service, SiteSettings } from "@/types";

export const defaultServices: Service[] = [
  {
    id: "svc-acupuncture",
    title: "Акупунктура",
    description:
      "Терапія тонкими голками для відновлення потоку меридіанів, зменшення напруги та підтримки природного зцілення.",
    price: "від 900 грн",
  },
  {
    id: "svc-herbal",
    title: "Фітотерапія",
    description:
      "Індивідуальні рослинні формули відповідно до конституції, сезону та цілей лікування.",
    price: "від 650 грн",
  },
  {
    id: "svc-tuina",
    title: "Масаж (Туй На)",
    description:
      "Терапевтична робота з тілом із ритмічним тиском для зняття застою та покращення рухливості.",
    price: "від 800 грн",
  },
  {
    id: "svc-diagnostics",
    title: "Діагностика",
    description: "Оцінка пульсу, язика, способу життя та енергії для ясного плану догляду.",
    price: "від 550 грн",
  },
];

export const defaultDoctors: Doctor[] = [
  {
    id: "doc-lin",
    name: "Dr. Mei Lin",
    specialization: "Акупунктура та робота з болем",
    experience: "18 років",
    photo:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "doc-chen",
    name: "Dr. Wei Chen",
    specialization: "Фітотерапія та діагностика",
    experience: "22 роки",
    photo:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "doc-hao",
    name: "Dr. An Hao",
    specialization: "Терапія Туй На та реабілітація",
    experience: "14 років",
    photo:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80",
  },
];

export const defaultReviews: Review[] = [
  {
    id: "review-oksana",
    name: "Оксана",
    city: "Луцьк",
    text: "Після курсу акупунктури зменшилась напруга у спині, а консультації були дуже уважними і спокійними.",
  },
  {
    id: "review-andrii",
    name: "Андрій",
    city: "Ківерці",
    text: "Сподобалось, що мені пояснили план терапії простими словами і підібрали процедури без поспіху.",
  },
  {
    id: "review-mariia",
    name: "Марія",
    city: "Рожище",
    text: "Масаж Туй На допоміг відчути легкість у шиї та плечах. У центрі дуже чисто, тепло і професійно.",
  },
];

export const defaultFaqs: FaqItem[] = [
  {
    id: "faq-first-visit",
    question: "Що входить у першу консультацію?",
    answer:
      "Перший візит включає розмову про скарги та спосіб життя, огляд, діагностику пульсу й язика, а також рекомендації щодо подальшого плану терапії.",
  },
  {
    id: "faq-acupuncture-pain",
    question: "Чи болюча акупунктура?",
    answer:
      "Більшість пацієнтів відчуває легке поколювання або тепло. Ми використовуємо тонкі стерильні голки та підбираємо інтенсивність процедури індивідуально.",
  },
  {
    id: "faq-course",
    question: "Скільки процедур потрібно пройти?",
    answer:
      "Кількість візитів залежить від стану, тривалості симптомів і реакції організму. Орієнтовний курс обговорюється після діагностики.",
  },
  {
    id: "faq-herbs",
    question: "Чи можна поєднувати фітотерапію з ліками?",
    answer:
      "Перед підбором трав'яної формули ми уточнюємо ваші ліки та протипоказання. У складних випадках рекомендуємо погодити поєднання з вашим лікарем.",
  },
  {
    id: "faq-tuina",
    question: "Кому підходить масаж Туй На?",
    answer:
      "Туй На часто обирають при м'язовій напрузі, скутості, втомі та потребі у м'якому відновленні рухливості. Перед процедурою фахівець оцінює можливі обмеження.",
  },
  {
    id: "faq-location",
    question: "Де знаходиться центр Яо Ван?",
    answer:
      "Ми працюємо у Луцьку за адресою: вулиця Данила Галицького, 14. Записатися можна телефоном або через форму на сайті.",
  },
];

export const defaultSiteSettings: SiteSettings = {
  title: "Яо Ван",
  description: "Центр традиційної китайської медицини",
  logoUrl:
    "https://www.image2url.com/r2/default/images/1778408721706-e499d2cd-e506-4d03-b096-4db03d65eece.jpg",
  navigation: [
    { id: "services", label: "Послуги", href: "#services" },
    { id: "doctors", label: "Лікарі", href: "#doctors" },
    { id: "reviews", label: "Відгуки", href: "#reviews" },
    { id: "faq", label: "FAQ", href: "#faq" },
    { id: "contact", label: "Контакти", href: "#contact" },
  ],
  headerCta: { label: "Запис", href: "#contact" },
  business: {
    phone: "+380 50 101 38 79",
    phoneHref: "tel:+380501013879",
    streetAddress: "вулиця Данила Галицького, 14",
    city: "Луцьк",
    region: "Волинська область",
    country: "UA",
    openingHours: "Mo-Fr 09:00-19:00",
    displayHours: "Пн-Пт, 9:00-19:00",
  },
  footer: {
    title: "Яо Ван",
    description: "Центр традиційної китайської медицини",
    address: "вулиця Данила Галицького, 14\nЛуцьк, Волинська область\n+38 050 101 3879",
    hours: "Понеділок-п'ятниця: 9:00-19:00\nСубота: зачинено\nНеділя: зачинено",
  },
};

export const defaultHomePageContent: HomePageContent = {
  seo: {
    title: "Яо Ван - Центр традиційної китайської медицини",
    description:
      "Цілісна китайська медицина, акупунктура, фітотерапія, масаж Туй На та діагностика для природного балансу.",
    keywords: [
      "традиційна китайська медицина",
      "акупунктура",
      "фітотерапія",
      "Туй На",
      "Yao Wang",
      "Яо Ван",
    ],
  },
  hero: {
    badge: "Цілісне зцілення, баланс, природна терапія",
    title: "Яо Ван - Центр традиційної китайської медицини",
    subtitle: "Акупунктура, фітотерапія, масаж Туй На та діагностика в Луцьку",
    description:
      "Допомагаємо відновити баланс організму природними методами, поєднуючи традиційну діагностику з уважним персональним планом догляду.",
    imageUrl:
      "https://www.image2url.com/r2/default/images/1778396121971-109cb289-467e-45b5-bacf-f7a8c57ce8db.webp",
    imageAlt: "Інгредієнти китайської фітотерапії на лікувальному столі",
    primaryCta: { label: "Записатися на консультацію у Луцьку", href: "#contact" },
    secondaryCta: { label: "Переглянути послуги", href: "#services" },
    quote: {
      text: "Ці рухається там, де є уважна турбота.",
      description: "Плани лікування для тіла, розуму та сезону.",
    },
  },
  about: {
    eyebrow: "Філософія",
    title: "Баланс як щоденна практика",
    description: "",
    body:
      "Ми працюємо з інь-ян, потоком меридіанів і конституційними особливостями, щоб допомогти тілу повернутися до власного ритму. Кожен візит поєднує традиційну діагностику з практичними порадами щодо сну, харчування, руху та відновлення.",
    principles: [
      { id: "yin-yang", label: "Інь-Ян", icon: "sun" },
      { id: "energy-flow", label: "Потік енергії", icon: "leaf" },
      { id: "diagnostics", label: "Діагностика", icon: "stethoscope" },
    ],
  },
  services: {
    eyebrow: "Терапії",
    title: "Послуги",
    description: "Сфокусовані терапії відповідно до вашого тіла, сезону та цілей догляду.",
    items: defaultServices,
  },
  doctors: {
    eyebrow: "Фахівці",
    title: "Лікарі",
    description: "Досвідчені практики з глибокою основою у традиційній китайській медицині.",
    items: defaultDoctors,
  },
  reviews: {
    eyebrow: "Досвід пацієнтів",
    title: "Відгуки",
    description:
      "Короткі історії людей, які звернулися до центру за підтримкою та відновленням.",
    items: defaultReviews,
  },
  faq: {
    eyebrow: "Питання",
    title: "FAQ",
    description: "Відповіді на найчастіші питання перед першим візитом до центру Яо Ван.",
    items: defaultFaqs,
  },
  contact: {
    eyebrow: "Консультація",
    title: "Зробіть спокійний перший крок",
    submitLabel: "Надіслати запит",
  },
};
