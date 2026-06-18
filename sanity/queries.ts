import {defineQuery} from 'next-sanity'

const imageFields = `
  asset->{
    _id,
    url,
    metadata {
      lqip,
      dimensions { width, height }
    }
  },
  alt,
  crop,
  hotspot
`

export const ARTICLES_QUERY = defineQuery(`
  *[_type == "article" && defined(slug.current)]
    | order(publishedAt desc) {
      _id,
      title,
      slug,
      dek,
      coverImage,
      publishedAt,
      featured,
      "author": author->{name, slug, image},
      "categories": categories[]->{title, slug}
    }
`)

export const ARTICLE_QUERY = defineQuery(`
  *[_type == "article" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    dek,
    coverImage,
    publishedAt,
    body,
    seoTitle,
    seoDescription,
    "author": author->{name, slug, image, bio},
    "categories": categories[]->{title, slug}
  }
`)

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_id == "siteSettings" || _type == "siteSettings"][0] {
    title,
    description,
    logo { ${imageFields} },
    logoUrl,
    navigation[] {
      "id": coalesce(_key, label),
      label,
      href
    },
    headerCta,
    business,
    footer,
    "homepageFeaturedArticle": homepageFeaturedArticle->{
      _id,
      title,
      slug,
      dek,
      coverImage,
      publishedAt
    }
  }
`)

export const HOME_PAGE_QUERY = defineQuery(`
  *[_id == "homePage" || _type == "homePage"][0] {
    seo,
    hero {
      badge,
      title,
      subtitle,
      description,
      image { ${imageFields} },
      imageUrl,
      imageAlt,
      primaryCta,
      secondaryCta,
      quote
    },
    about {
      eyebrow,
      title,
      description,
      body,
      principles[] {
        "id": coalesce(_key, label),
        label,
        icon
      }
    },
    services {
      eyebrow,
      title,
      description,
      items[] {
        "id": coalesce(_key, title),
        title,
        description,
        price
      }
    },
    doctors {
      eyebrow,
      title,
      description,
      items[] {
        "id": coalesce(_key, name),
        name,
        specialization,
        experience,
        image { ${imageFields} },
        imageUrl,
        imageAlt,
        "photo": coalesce(image.asset->url, imageUrl)
      }
    },
    reviews {
      eyebrow,
      title,
      description,
      items[] {
        "id": coalesce(_key, name),
        name,
        city,
        text
      }
    },
    faq {
      eyebrow,
      title,
      description,
      items[] {
        "id": coalesce(_key, question),
        question,
        answer
      }
    },
    contact
  }
`)
