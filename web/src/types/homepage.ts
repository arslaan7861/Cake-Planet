export interface HomepageHero {
  badges: {
    eggless: string;
    delivery: string;
    rating: string;
  };
  headline: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  featuredCake: {
    title: string;
    subtitle: string;
    price: string;
    weight: string;
    imageUrl: string;
    alt: string;
  };
}

export interface HomepageCategory {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  imageUrl: string;
  alt: string;
}

export interface HomepageMorningItem {
  id: string;
  title: string;
  description: string;
  price: string;
  deliveryTag: string;
  isEggless: boolean;
  imageUrl: string;
  alt: string;
}

export interface HomepageFavoriteCake {
  id: string;
  slug: string;
  title: string;
  flavorNotes: string;
  price: string;
  servings: string;
  isEggless: boolean;
  badge: string;
  rating: string;
  imageUrl: string;
  alt: string;
}

export interface HomepageCustomizerBanner {
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  previewTitle: string;
  previewSubtitle: string;
  imageUrl: string;
  alt: string;
}

export interface HomepagePromise {
  id: string;
  icon: "leaf" | "snowflake" | "map-pin";
  title: string;
  description: string;
}

export interface HomepageData {
  hero: HomepageHero;
  categoriesSection: {
    eyebrow: string;
    title: string;
    items: HomepageCategory[];
  };
  morningBatchSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAllLabel: string;
    items: HomepageMorningItem[];
  };
  cityFavoritesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAllLabel: string;
    items: HomepageFavoriteCake[];
  };
  customizerBanner: HomepageCustomizerBanner;
  promisesSection: {
    eyebrow: string;
    title: string;
    items: HomepagePromise[];
  };
}
