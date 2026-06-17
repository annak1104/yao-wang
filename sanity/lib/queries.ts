import { defineQuery } from "next-sanity";

const localizedFields = `{
  uk,
  en
}`;

const imageFields = `{
  ...,
  asset->{
    _id,
    url,
    metadata {
      dimensions,
      lqip
    }
  }
}`;

const sectionHeadingFields = `{
  eyebrow ${localizedFields},
  title ${localizedFields},
  description ${localizedFields}
}`;

export const heroQuery = defineQuery(`
  *[_type == "heroSection"][0]{
    _id,
    badge ${localizedFields},
    headline ${localizedFields},
    subheadline ${localizedFields},
    body ${localizedFields},
    primaryCta ${localizedFields},
    secondaryCta ${localizedFields},
    image ${imageFields},
    imageAlt ${localizedFields},
    overlayQuote ${localizedFields},
    overlaySubtext ${localizedFields}
  }
`);

export const aboutQuery = defineQuery(`
  *[_type == "aboutSection"][0]{
    _id,
    eyebrow ${localizedFields},
    title ${localizedFields},
    body ${localizedFields}
  }
`);

export const servicesQuery = defineQuery(`
  {
    "section": *[_type == "servicesSection"][0]{
      _id,
      heading ${sectionHeadingFields}
    },
    "items": *[_type == "service"] | order(sortOrder asc, _createdAt asc){
      _id,
      title ${localizedFields},
      description ${localizedFields},
      price ${localizedFields},
      sortOrder
    }
  }
`);

export const benefitsQuery = defineQuery(`
  {
    "section": *[_type == "advantagesSection"][0]{
      _id,
      heading ${sectionHeadingFields}
    },
    "items": *[_type == "advantage"] | order(sortOrder asc, _createdAt asc){
      _id,
      label ${localizedFields},
      icon,
      sortOrder
    }
  }
`);

export const doctorsQuery = defineQuery(`
  {
    "section": *[_type == "doctorsSection"][0]{
      _id,
      heading ${sectionHeadingFields}
    },
    "items": *[_type == "doctor"] | order(sortOrder asc, _createdAt asc){
      _id,
      name ${localizedFields},
      specialization ${localizedFields},
      experience ${localizedFields},
      photo ${imageFields},
      photoAlt ${localizedFields},
      sortOrder
    }
  }
`);

export const reviewsQuery = defineQuery(`
  {
    "section": *[_type == "testimonialsSection"][0]{
      _id,
      heading ${sectionHeadingFields}
    },
    "items": *[_type == "testimonial"] | order(sortOrder asc, _createdAt asc){
      _id,
      name ${localizedFields},
      city ${localizedFields},
      text ${localizedFields},
      sortOrder
    }
  }
`);

export const contactQuery = defineQuery(`
  *[_type == "contactSection"][0]{
    _id,
    eyebrow ${localizedFields},
    title ${localizedFields},
    phone,
    phoneDisplay ${localizedFields},
    address ${localizedFields},
    hours ${localizedFields},
    formSubmitLabel ${localizedFields},
    nameLabel ${localizedFields},
    phoneLabel ${localizedFields},
    messageLabel ${localizedFields}
  }
`);

export const footerQuery = defineQuery(`
  *[_type == "footerSection"][0]{
    _id,
    businessName ${localizedFields},
    tagline ${localizedFields},
    addressLine1 ${localizedFields},
    addressLine2 ${localizedFields},
    addressLine3 ${localizedFields},
    phone,
    phoneDisplay ${localizedFields},
    hours ${localizedFields}
  }
`);

export const settingsQuery = defineQuery(`
  {
    "logo": *[_type == "navigation"][0].logo ${imageFields},
    "logoAlt": *[_type == "navigation"][0].logoAlt ${localizedFields},
    "phone": coalesce(*[_type == "contactSection"][0].phone, *[_type == "footerSection"][0].phone),
    "phoneDisplay": coalesce(
      *[_type == "contactSection"][0].phoneDisplay,
      *[_type == "footerSection"][0].phoneDisplay
    ) ${localizedFields},
    "address": *[_type == "contactSection"][0].address ${localizedFields},
    "addressLines": *[_type == "footerSection"][0]{
      addressLine1 ${localizedFields},
      addressLine2 ${localizedFields},
      addressLine3 ${localizedFields}
    },
    "socialLinks": coalesce(*[_type == "siteSettings"][0].socialLinks, [])
  }
`);

export const seoQuery = defineQuery(`
  *[_type == "seoSettings"][0]{
    _id,
    title ${localizedFields},
    description ${localizedFields},
    ogImage ${imageFields}
  }
`);

export const homepageQuery = defineQuery(`
  {
    "hero": ${heroQuery},
    "about": ${aboutQuery},
    "services": ${servicesQuery},
    "benefits": ${benefitsQuery},
    "doctors": ${doctorsQuery},
    "reviews": ${reviewsQuery},
    "contact": ${contactQuery},
    "footer": ${footerQuery},
    "settings": ${settingsQuery},
    "seo": ${seoQuery}
  }
`);
