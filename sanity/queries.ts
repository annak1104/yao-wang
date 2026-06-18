import {defineQuery} from 'next-sanity'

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
  *[_type == "siteSettings"][0] {
    title,
    description,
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
