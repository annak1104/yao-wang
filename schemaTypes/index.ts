import { localizedString } from "./objects/localizedString";
import { localizedText } from "./objects/localizedText";
import { navLink } from "./objects/navLink";
import { sectionHeading } from "./objects/sectionHeading";

import { aboutSection } from "./documents/aboutSection";
import { advantage } from "./documents/advantage";
import { advantagesSection } from "./documents/advantagesSection";
import { contactSection } from "./documents/contactSection";
import { doctor } from "./documents/doctor";
import { doctorsSection } from "./documents/doctorsSection";
import { footerSection } from "./documents/footerSection";
import { heroSection } from "./documents/heroSection";
import { navigation } from "./documents/navigation";
import { seoSettings } from "./documents/seoSettings";
import { service } from "./documents/service";
import { servicesSection } from "./documents/servicesSection";
import { testimonial } from "./documents/testimonial";
import { testimonialsSection } from "./documents/testimonialsSection";

export const schemaTypes = [
  // Reusable objects
  localizedString,
  localizedText,
  sectionHeading,
  navLink,

  // Singleton sections
  heroSection,
  aboutSection,
  servicesSection,
  advantagesSection,
  testimonialsSection,
  doctorsSection,
  contactSection,
  footerSection,
  navigation,
  seoSettings,

  // Repeatable content
  service,
  advantage,
  doctor,
  testimonial,
];
