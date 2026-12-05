import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Clock,
  Leaf,
  MapPin,
  Snowflake,
  Sparkles,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import homepageJson from "@/data/homepage.json";
import type { HomepageData, HomepagePromise } from "@/types/homepage";

const data = homepageJson as HomepageData;

function PromiseIcon({ icon }: { icon: HomepagePromise["icon"] }) {
  switch (icon) {
    case "leaf":
      return <Leaf className="size-5 text-dietary-eggless" />;
    case "snowflake":
      return <Snowflake className="size-5 text-logistics-transit" />;
    case "map-pin":
      return <MapPin className="size-5 text-primary" />;
  }
}

export default function HomePage() {
  const {
    hero,
    categoriesSection,
    morningBatchSection,
    cityFavoritesSection,
    customizerBanner,
    promisesSection,
  } = data;

  return (
    <div className="bg-surface text-cocoa-solid">
      <main className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
        {/* 1. Hero Split Section (Immediate SSR render, zero GSAP for fast LCP) */}
        <section className="py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="eggless">{hero.badges.eggless}</Badge>
                <Badge variant="fulfillment">{hero.badges.delivery}</Badge>
                <Badge variant="gold">{hero.badges.rating}</Badge>
              </div>

              <h1 className="font-serif text-4xl font-semibold tracking-tight text-cocoa-solid sm:text-5xl lg:text-[56px] lg:leading-[1.12]">
                {hero.headline}
              </h1>

              <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
                {hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <Link href="/vitrine" className="w-full sm:w-auto">
                  <Button variant="default" size="lg" className="w-full sm:w-auto gap-2">
                    <span>{hero.primaryCta}</span>
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
                <Link href="/vitrine?cat=tiers" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    {hero.secondaryCta}
                  </Button>
                </Link>
              </div>
            </div>

            {/* Featured Hero Cake Card */}
            <div className="lg:col-span-5">
              <div className="group relative overflow-hidden rounded-3xl border border-parchment-border bg-surface-container-low shadow-cocoa-hover">
                <div className="relative aspect-[4/3] sm:aspect-square lg:aspect-[4/4.3] w-full overflow-hidden bg-surface-container">
                  <Image
                    src={hero.featuredCake.imageUrl}
                    alt={hero.featuredCake.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cocoa-solid/75 via-cocoa-solid/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-on-primary">
                    <div className="min-w-0">
                      <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-tertiary-fixed">
                        {hero.featuredCake.subtitle}
                      </p>
                      <h2 className="font-serif text-xl sm:text-2xl font-semibold leading-tight truncate">
                        {hero.featuredCake.title}
                      </h2>
                      <p className="font-sans text-xs text-on-primary/85 mt-0.5">
                        {hero.featuredCake.weight}
                      </p>
                    </div>
                    <div className="rounded-full bg-surface px-3.5 py-1.5 text-cocoa-solid font-sans text-base font-bold tabular-nums shadow-sm shrink-0">
                      {hero.featuredCake.price}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Browse by Category (Arched Cards) */}
        <section className="py-10 sm:py-14 border-t border-parchment-border">
          <div className="mb-6 sm:mb-8 flex flex-col gap-1.5">
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-primary">
              {categoriesSection.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-cocoa-solid">
              {categoriesSection.title}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 sm:gap-5">
            {categoriesSection.items.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="gsap-stagger group flex flex-col items-center text-center rounded-t-full rounded-b-2xl border border-parchment-border bg-surface-container-lowest p-2.5 pb-4 shadow-cocoa-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cocoa-hover"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-t-full rounded-b-xl bg-surface-container">
                  <Image
                    src={cat.imageUrl}
                    alt={cat.alt}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 15vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-3 font-serif text-base font-medium text-cocoa-solid group-hover:text-primary transition-colors">
                  {cat.title}
                </h3>
                <p className="font-sans text-xs text-cocoa-dust mt-0.5">{cat.subtitle}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Morning Batch • 45-Min Express Delivery */}
        <section className="py-10 sm:py-14 border-t border-parchment-border">
          <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-parchment-border bg-surface-container-low px-5 py-4 sm:px-6 sm:py-5">
            <div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-secondary">
                {morningBatchSection.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-cocoa-solid mt-1">
                {morningBatchSection.title}
              </h2>
              <p className="font-sans text-sm text-cocoa-dust mt-1">
                {morningBatchSection.subtitle}
              </p>
            </div>
            <Link
              href="/vitrine"
              className="inline-flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wider text-primary hover:underline shrink-0"
            >
              <span>{morningBatchSection.viewAllLabel}</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {morningBatchSection.items.map((item) => (
              <Card
                key={item.id}
                className="gsap-stagger overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-cocoa-hover"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-container">
                  <Image
                    src={item.imageUrl}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="fulfillment" className="gap-1 shadow-xs">
                      <Clock className="size-3" />
                      {item.deliveryTag}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-lg leading-snug">{item.title}</CardTitle>
                    <span className="font-sans text-base font-bold tabular-nums text-cocoa-solid shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <CardDescription className="text-xs leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="pt-2 justify-between">
                  {item.isEggless ? (
                    <Badge variant="eggless">100% Eggless</Badge>
                  ) : (
                    <Badge variant="egg">Contains Egg</Badge>
                  )}
                  <Link href="/vitrine">
                    <Button variant="outline" size="xs">
                      Add Now
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. Popular Celebration Cakes (City Favorites) */}
        <section className="py-10 sm:py-14 border-t border-parchment-border">
          <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-primary">
                {cityFavoritesSection.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-cocoa-solid mt-1">
                {cityFavoritesSection.title}
              </h2>
              <p className="font-sans text-sm text-cocoa-dust mt-1">
                {cityFavoritesSection.subtitle}
              </p>
            </div>
            <Link
              href="/vitrine"
              className="inline-flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wider text-primary hover:underline shrink-0"
            >
              <span>{cityFavoritesSection.viewAllLabel}</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cityFavoritesSection.items.map((cake) => (
              <Card
                key={cake.id}
                className="gsap-stagger overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-cocoa-hover"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-container">
                  <Image
                    src={cake.imageUrl}
                    alt={cake.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {cake.isEggless ? (
                      <Badge variant="eggless">100% Eggless</Badge>
                    ) : (
                      <Badge variant="egg">Contains Egg</Badge>
                    )}
                  </div>
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-bold text-cocoa-solid shadow-xs">
                    <Star className="size-3 fill-dietary-gold text-dietary-gold" />
                    <span className="tabular-nums">{cake.rating}</span>
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="gold">{cake.badge}</Badge>
                    <span className="text-[11px] font-medium text-cocoa-dust">{cake.servings}</span>
                  </div>
                  <CardTitle className="text-lg mt-2 leading-snug">{cake.title}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed">
                    {cake.flavorNotes}
                  </CardDescription>
                </CardHeader>

                <CardFooter className="pt-2 flex items-center justify-between gap-3 border-t border-parchment-border">
                  <span className="font-sans text-lg font-bold tabular-nums text-cocoa-solid">
                    {cake.price}
                  </span>
                  <Link href="/vitrine">
                    <Button size="sm">Add to Cart</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* 5. Custom Cake Builder Banner */}
        <section className="py-10 sm:py-14">
          <div className="gsap-reveal overflow-hidden rounded-3xl border border-dietary-gold-border bg-surface-container-low shadow-cocoa-card">
            <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
              <div className="flex flex-col gap-4 lg:col-span-7">
                <Badge variant="gold" className="w-fit gap-1.5">
                  <Sparkles className="size-3" />
                  {customizerBanner.badge}
                </Badge>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-cocoa-solid">
                  {customizerBanner.title}
                </h2>
                <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-xl">
                  {customizerBanner.description}
                </p>

                <ul className="flex flex-col gap-2 py-1">
                  {customizerBanner.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 font-sans text-xs sm:text-sm text-cocoa-solid"
                    >
                      <span className="flex size-5 items-center justify-center rounded-full bg-dietary-eggless-bg text-dietary-eggless shrink-0">
                        <Check className="size-3" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link href={customizerBanner.ctaHref}>
                    <Button variant="default" size="lg" className="gap-2">
                      <span>{customizerBanner.ctaLabel}</span>
                      <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-container border border-parchment-border">
                  <Image
                    src={customizerBanner.imageUrl}
                    alt={customizerBanner.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-surface/95 backdrop-blur-sm px-4 py-3 border border-parchment-border shadow-sm">
                    <p className="font-serif text-sm font-semibold text-cocoa-solid">
                      {customizerBanner.previewTitle}
                    </p>
                    <p className="font-sans text-xs text-cocoa-dust">
                      {customizerBanner.previewSubtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. The Cake Planet Promise */}
        <section className="py-10 sm:py-14 border-t border-parchment-border">
          <div className="mb-8 text-center">
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-primary">
              {promisesSection.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-cocoa-solid mt-1">
              {promisesSection.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {promisesSection.items.map((promise) => (
              <Card key={promise.id} className="gsap-stagger">
                <CardContent className="pt-6 flex flex-col gap-3">
                  <div className="flex size-11 items-center justify-center rounded-full bg-surface-container-low border border-parchment-border shadow-xs">
                    <PromiseIcon icon={promise.icon} />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-cocoa-solid">
                    {promise.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {promise.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
