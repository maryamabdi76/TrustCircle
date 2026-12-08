'use client';

import { ArrowRight, Search, ShieldCheck, Star } from 'lucide-react';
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

  return (
    <section className="relative overflow-hidden bg-[#f7f8f6] dark:bg-slate-950">
      <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:px-12 lg:py-24">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-2 text-sm font-medium text-emerald-800 shadow-sm dark:border-emerald-900 dark:bg-slate-900 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            <span>{locale === 'fa' ? 'خرید مطمئن‌تر با تجربه‌های واقعی' : 'Real experiences. Better decisions.'}</span>
          </div>
          <h1 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            {t('hero.title')}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
            {t('hero.subtitle')}
          </p>
          <form onSubmit={search} className="mt-9 flex max-w-xl gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={locale === 'fa' ? 'نام فروشگاه یا برند را جستجو کنید' : 'Search a store or brand'}
                aria-label={locale === 'fa' ? 'جستجوی فروشگاه' : 'Search stores'}
                className="h-12 border-0 bg-transparent ps-11 shadow-none focus-visible:ring-0"
              />
            </div>
            <Button className="h-12 rounded-xl px-5" type="submit">
              {locale === 'fa' ? 'جستجو' : 'Search'}
              <ArrowRight className="ms-2 h-4 w-4" />
            </Button>
          </form>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{locale === 'fa' ? 'نظرهای واقعی خریداران' : 'Reviews from real shoppers'}</span>
            <Link href={PATHS.BUSINESSES.ROOT} className="font-semibold text-slate-800 underline decoration-slate-300 underline-offset-4 hover:text-emerald-700 dark:text-slate-200">
              {locale === 'fa' ? 'دیدن همه کسب‌وکارها' : 'Explore businesses'}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-emerald-100/70 blur-2xl dark:bg-emerald-950/40" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-2 shadow-2xl shadow-slate-900/15 dark:border-slate-700 dark:bg-slate-900">
            <div className="relative aspect-[1.12/1] overflow-hidden rounded-[1.55rem] bg-slate-100">
              <Image src="/images/Landing.webp" alt="A shopper discovering trusted businesses" fill priority sizes="(max-width: 1024px) 90vw, 520px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 start-5 text-white">
                <p className="text-sm font-medium text-white/80">{locale === 'fa' ? 'جامعه‌ای برای خرید آگاهانه' : 'A community for confident shopping'}</p>
                <p className="mt-1 text-2xl font-semibold">{locale === 'fa' ? 'اعتماد، از تجربه شروع می‌شود' : 'Trust starts with experience'}</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -start-5 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:start-auto sm:-end-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><ShieldCheck className="h-5 w-5" /></span>
            <span><span className="block text-sm font-semibold text-slate-900 dark:text-white">{locale === 'fa' ? 'انتخاب با اطمینان' : 'Shop with confidence'}</span><span className="block text-xs text-slate-500">{locale === 'fa' ? 'بر پایه تجربه خریداران' : 'Powered by shopper stories'}</span></span>
          </div>
        </div>
      </div>
    </section>
  );
};
