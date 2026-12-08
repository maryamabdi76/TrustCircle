'use client';

import { ArrowDownLeft, ArrowRight, Search, ShieldCheck, Star } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PATHS } from '@/constants/PATHS';

export const Hero = () => {
  const t = useTranslations('LandingPage');
  const locale = useLocale();
  const router = useRouter();
  const [query, setQuery] = useState('');

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('name', query.trim());
    router.push(`${PATHS.BUSINESSES.ROOT}${params.size ? `?${params}` : ''}`);
  };

  const isPersian = locale === 'fa';

  return (
    <section className="relative overflow-hidden bg-[#182436] text-[#fffaf2]">
      <div className="pointer-events-none absolute -end-24 -top-32 h-[28rem] w-[28rem] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -end-8 -top-16 h-[24rem] w-[24rem] rounded-full border border-white/10" />
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-20">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#ffad91]">
            <span className="h-2 w-2 rounded-full bg-[#ff775e]" />
            {isPersian ? 'خرید با دید باز' : 'A little more certainty'}
          </div>
          <h1 className="max-w-[680px] text-[clamp(3rem,7vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
            {t('hero.title')}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#d3d9df] sm:text-xl">
            {t('hero.subtitle')}
          </p>
          <form onSubmit={search} className="mt-9 flex max-w-xl gap-2 rounded-xl bg-[#fffaf2] p-2 text-[#182436] shadow-2xl shadow-black/20">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#718093]" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={isPersian ? 'نام فروشگاه یا برند' : 'Search a store or brand'}
                aria-label={isPersian ? 'جستجوی فروشگاه' : 'Search stores'}
                className="h-12 border-0 bg-transparent ps-11 text-[#182436] shadow-none placeholder:text-[#718093] focus-visible:ring-0"
              />
            </div>
            <Button className="h-12 rounded-lg bg-[#ff775e] px-5 text-[#182436] hover:bg-[#ff927b]" type="submit">
              {isPersian ? 'جستجو' : 'Search'}
              <ArrowRight className="ms-2 h-4 w-4" />
            </Button>
          </form>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#d3d9df]">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#ffad91]" />
              {isPersian ? 'تجربه‌های خریداران را بخوانید' : 'Learn from other shoppers'}
            </span>
            <Link href={PATHS.BUSINESSES.ROOT} className="font-semibold text-white underline decoration-[#ff775e] underline-offset-4 hover:text-[#ffad91]">
              {isPersian ? 'مرور کسب‌وکارها' : 'Browse businesses'}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px] lg:me-0">
          <div className="absolute -inset-4 rotate-[-4deg] rounded-[2rem] bg-[#ff775e]" />
          <div className="relative aspect-[0.84/1] overflow-hidden rounded-[1.5rem] bg-[#d9d4c9]">
            <Image
              src="/images/bag-1.jpg"
              alt={isPersian ? 'کیف خرید در فروشگاه' : 'A shopping bag from a local store'}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 460px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101927]/75 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffad91]">
                  {isPersian ? 'قبل از خرید' : 'Before you buy'}
                </p>
                <p className="mt-2 max-w-xs text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  {isPersian ? 'تجربه دیگران را با خود همراه کنید.' : 'Take someone else’s experience with you.'}
                </p>
              </div>
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fffaf2] text-[#182436] sm:flex">
                <Star className="h-5 w-5 fill-[#ff775e] text-[#ff775e]" />
              </span>
            </div>
          </div>
          <div className="absolute -bottom-5 -start-5 flex items-center gap-3 rounded-xl bg-[#fffaf2] px-4 py-3 text-[#182436] shadow-xl sm:-start-10">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff775e]/15 text-[#c74f3c]">
              <ArrowDownLeft className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold">{isPersian ? 'از تجربه شروع کنید' : 'Start with real stories'}</span>
              <span className="block text-xs text-[#718093]">{isPersian ? 'جستجو، مقایسه، انتخاب' : 'Search · compare · decide'}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
