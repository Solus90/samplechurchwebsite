import { groq } from 'next-sanity';

// Homepage
export const homepageQuery = groq`*[_type == "homepage"][0] {
  hero {
    heading,
    textColors {
      headingColor {hex},
      bodyColor {hex},
      secondaryTextColor {hex}
    },
    buttonText,
    buttonLink,
    buttonColors {
      buttonColor {hex},
      buttonHoverColor {hex},
      buttonTextColor {hex}
    },
    backgroundImage
  },
  serviceTimes {
    title,
    description,
    textColors {
      headingColor {hex},
      bodyColor {hex},
      secondaryTextColor {hex}
    },
    buttonText,
    buttonLink,
    buttonColors {
      buttonColor {hex},
      buttonHoverColor {hex},
      buttonTextColor {hex}
    }
  },
  getConnected {
    title,
    description,
    textColors {
      headingColor {hex},
      bodyColor {hex},
      secondaryTextColor {hex}
    },
    buttonText,
    buttonLink,
    buttonColors {
      buttonColor {hex},
      buttonHoverColor {hex},
      buttonTextColor {hex}
    }
  },
  liveStream {
    title,
    description,
    youtubeVideoId,
    subtitle,
    textColors {
      headingColor {hex},
      bodyColor {hex},
      secondaryTextColor {hex}
    }
  },
  planVisit {
    title,
    subtitle,
    image,
    textColors {
      headingColor {hex},
      bodyColor {hex},
      secondaryTextColor {hex}
    },
    buttonText,
    buttonLink,
    buttonColors {
      buttonColor {hex},
      buttonHoverColor {hex},
      buttonTextColor {hex}
    }
  },
  latestSermon {
    title,
    sermonTitle,
    pastor,
    image,
    textColors {
      headingColor {hex},
      bodyColor {hex},
      secondaryTextColor {hex}
    },
    buttonText,
    buttonLink,
    buttonColors {
      buttonColor {hex},
      buttonHoverColor {hex},
      buttonTextColor {hex}
    }
  },
  upcomingEvents {
    title,
    subtitle,
    image,
    textColors {
      headingColor {hex},
      bodyColor {hex},
      secondaryTextColor {hex}
    },
    buttonText,
    buttonLink,
    buttonColors {
      buttonColor {hex},
      buttonHoverColor {hex},
      buttonTextColor {hex}
    }
  },
  welcomeMessage {
    title,
    content,
    textColors {
      headingColor {hex},
      bodyColor {hex},
      secondaryTextColor {hex}
    }
  }
}`;

// Page Content
export const pageContentQuery = groq`*[_type == "pageContent" && page == $page][0] {
  _id,
  page,
  title,
  description,
  content,
  contactInfo {
    address,
    phone,
    email,
    serviceTimes
  }
}`;

// Events
export const eventsQuery = groq`*[_type == "event"] | order(date asc) {
  _id,
  title,
  slug,
  description,
  date,
  location,
  image,
  publishedAt
}`;

export const eventBySlugQuery = groq`*[_type == "event" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  description,
  date,
  location,
  image,
  publishedAt
}`;

// Announcements
export const announcementsQuery = groq`*[_type == "announcement"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  content,
  image,
  publishedAt
}`;

export const announcementBySlugQuery = groq`*[_type == "announcement" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  content,
  image,
  publishedAt
}`;

// Sermons
export const sermonsQuery = groq`*[_type == "sermon"] | order(date desc) {
  _id,
  title,
  slug,
  pastor,
  description,
  videoUrl,
  youtubeVideoId,
  image,
  date,
  isFeatured
}`;

export const featuredSermonQuery = groq`*[_type == "sermon" && isFeatured == true] | order(date desc) [0] {
  _id,
  title,
  slug,
  pastor,
  description,
  videoUrl,
  youtubeVideoId,
  image,
  date
}`;

export const sermonBySlugQuery = groq`*[_type == "sermon" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  pastor,
  description,
  videoUrl,
  youtubeVideoId,
  image,
  date
}`;

// Ministries
export const ministriesQuery = groq`*[_type == "ministry"] | order(title asc) {
  _id,
  title,
  slug,
  description,
  icon,
  image,
  contactEmail,
  contactPhone
}`;

export const ministryBySlugQuery = groq`*[_type == "ministry" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  description,
  icon,
  image,
  content,
  contactEmail,
  contactPhone
}`;

// Site Settings
export const siteSettingsQuery = groq`*[_type == "siteSettings"][0] {
  title,
  description,
  siteName,
  logo {
    asset -> {
      _id,
      url
    },
    alt
  },
  colors {
    primaryButton {hex},
    primaryButtonHover {hex},
    textPrimary {hex},
    textSecondary {hex},
    background {hex}
  },
  footer {
    description,
    address,
    serviceTimes
  }
}`;

// Blog Posts
export const blogPostsQuery = groq`*[_type == "blogPost" && isPublished == true] | order(publishedAt desc) {
  _id,
  title,
  slug,
  author,
  authorImage,
  excerpt,
  featuredImage,
  categories,
  publishedAt,
  textColors {
    headingColor,
    bodyColor,
    secondaryTextColor
  },
  readMoreButtonColors {
    buttonColor {hex},
    buttonHoverColor {hex},
    buttonTextColor {hex}
  }
}`;

export const blogPostBySlugQuery = groq`*[_type == "blogPost" && slug.current == $slug && isPublished == true][0] {
  _id,
  title,
  slug,
  author,
  authorImage,
  excerpt,
  content,
  featuredImage,
  categories,
  publishedAt,
  textColors {
    headingColor,
    bodyColor,
    secondaryTextColor
  },
  readMoreButtonColors {
    buttonColor {hex},
    buttonHoverColor {hex},
    buttonTextColor {hex}
  }
}`;

export const recentBlogPostsQuery = groq`*[_type == "blogPost" && isPublished == true] | order(publishedAt desc) [0...3] {
  _id,
  title,
  slug,
  author,
  excerpt,
  featuredImage,
  publishedAt
}`;
