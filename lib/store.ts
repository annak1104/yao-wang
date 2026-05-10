"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { defaultDoctors, defaultPromotions, defaultServices } from "@/lib/default-data";
import { uid } from "@/lib/utils";
import type { ContactInput, DoctorInput, PromotionInput, ServiceInput } from "@/lib/schemas";
import type { ContactRequest, Doctor, Promotion, Service } from "@/types";

type YaoWangState = {
  services: Service[];
  doctors: Doctor[];
  promotions: Promotion[];
  contacts: ContactRequest[];
  addService: (service: ServiceInput) => void;
  updateService: (id: string, service: ServiceInput) => void;
  deleteService: (id: string) => void;
  addDoctor: (doctor: DoctorInput) => void;
  updateDoctor: (id: string, doctor: DoctorInput) => void;
  deleteDoctor: (id: string) => void;
  addPromotion: (promotion: PromotionInput) => void;
  updatePromotion: (id: string, promotion: PromotionInput) => void;
  deletePromotion: (id: string) => void;
  addContact: (contact: ContactInput) => void;
};

export const useYaoWangStore = create<YaoWangState>()(
  persist(
    (set) => ({
      services: defaultServices,
      doctors: defaultDoctors,
      promotions: defaultPromotions,
      contacts: [],
      addService: (service) => set((state) => ({ services: [...state.services, { ...service, id: uid() }] })),
      updateService: (id, service) =>
        set((state) => ({ services: state.services.map((item) => (item.id === id ? { ...item, ...service } : item)) })),
      deleteService: (id) => set((state) => ({ services: state.services.filter((item) => item.id !== id) })),
      addDoctor: (doctor) => set((state) => ({ doctors: [...state.doctors, { ...doctor, id: uid() }] })),
      updateDoctor: (id, doctor) =>
        set((state) => ({ doctors: state.doctors.map((item) => (item.id === id ? { ...item, ...doctor } : item)) })),
      deleteDoctor: (id) => set((state) => ({ doctors: state.doctors.filter((item) => item.id !== id) })),
      addPromotion: (promotion) =>
        set((state) => ({ promotions: [...state.promotions, { ...promotion, id: uid() }] })),
      updatePromotion: (id, promotion) =>
        set((state) => ({
          promotions: state.promotions.map((item) => (item.id === id ? { ...item, ...promotion } : item))
        })),
      deletePromotion: (id) => set((state) => ({ promotions: state.promotions.filter((item) => item.id !== id) })),
      addContact: (contact) =>
        set((state) => ({
          contacts: [{ ...contact, id: uid(), createdAt: new Date().toISOString() }, ...state.contacts]
        }))
    }),
    {
      name: "yao-wang-db",
      partialize: (state) => ({
        services: state.services,
        doctors: state.doctors,
        promotions: state.promotions,
        contacts: state.contacts
      })
    }
  )
);
