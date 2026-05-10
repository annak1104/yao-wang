import type { Doctor, Promotion, Service } from "@/types";

export const defaultServices: Service[] = [
  {
    id: "svc-acupuncture",
    title: "Акупунктура",
    description: "Терапія тонкими голками для відновлення потоку меридіанів, зменшення напруги та підтримки природного зцілення.",
    price: "$90"
  },
  {
    id: "svc-herbal",
    title: "Фітотерапія",
    description: "Індивідуальні рослинні формули відповідно до конституції, сезону та цілей лікування.",
    price: "$65"
  },
  {
    id: "svc-tuina",
    title: "Масаж (Туй На)",
    description: "Терапевтична робота з тілом із ритмічним тиском для зняття застою та покращення рухливості.",
    price: "$80"
  },
  {
    id: "svc-diagnostics",
    title: "Діагностика",
    description: "Оцінка пульсу, язика, способу життя та енергії для ясного плану догляду.",
    price: "$55"
  }
];

export const defaultDoctors: Doctor[] = [
  {
    id: "doc-lin",
    name: "Dr. Mei Lin",
    specialization: "Акупунктура та робота з болем",
    experience: "18 років",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "doc-chen",
    name: "Dr. Wei Chen",
    specialization: "Фітотерапія та діагностика",
    experience: "22 роки",
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "doc-hao",
    name: "Dr. An Hao",
    specialization: "Терапія Туй На та реабілітація",
    experience: "14 років",
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80"
  }
];

export const defaultPromotions: Promotion[] = [
  {
    id: "promo-spring",
    title: "Весняна консультація балансу",
    description: "Сезонна діагностика з персональними чайними рекомендаціями для оновлення енергії.",
    date: "2026-05-12"
  },
  {
    id: "promo-herbs",
    title: "Тиждень фітотерапії",
    description: "Знижка 15% на першу індивідуальну трав'яну формулу після повної діагностики.",
    date: "2026-05-20"
  },
  {
    id: "promo-tuina",
    title: "Вечірні години Туй На",
    description: "Подовжені прийоми щочетверга для зняття м'язової напруги та відновлення.",
    date: "2026-06-04"
  }
];
