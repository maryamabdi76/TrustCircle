'use client';

import { ArrowDownLeft, ArrowRight, BadgeCheck, Heart, MessageCircle, Search, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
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

        <div className="relative mx-auto aspect-square w-full max-w-[520px] [perspective:1100px] lg:me-0" aria-label={isPersian ? 'نمای سه‌بعدی متحرک TrustCircle' : 'Animated 3D illustration of TrustCircle'} role="img">
          <div className="absolute inset-[8%] rounded-full bg-[#ff775e]/10 blur-3xl" />
          <div className="trust-orbit trust-orbit-one absolute inset-[8%] rounded-full border border-white/15" />
          <div className="trust-orbit trust-orbit-two absolute inset-[18%] rounded-full border border-dashed border-[#ffad91]/40" />
          <div className="absolute inset-[24%] rounded-full border border-white/10 bg-[radial-gradient(circle_at_34%_28%,rgba(255,255,255,.16),rgba(255,255,255,.025)_40%,rgba(255,119,94,.12)_68%,rgba(20,32,49,.8))] shadow-[inset_-18px_-22px_60px_rgba(0,0,0,.3),0_0_90px_rgba(255,119,94,.18)] [transform:rotateX(8deg)]" />
          <div className="trust-core absolute inset-0 m-auto flex h-28 w-28 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 text-[#ffad91] shadow-[0_20px_70px_rgba(0,0,0,.3)] backdrop-blur-xl sm:h-32 sm:w-32">
            <ShieldCheck className="h-14 w-14 stroke-[1.25] sm:h-16 sm:w-16" />
            <Sparkles className="absolute -end-3 -top-3 h-7 w-7 text-[#ff775e]" />
          </div>

          <div className="trust-float trust-float-a absolute left-[4%] top-[23%] flex items-center gap-3 rounded-2xl border border-white/15 bg-[#fffaf2] px-4 py-3 text-[#182436] shadow-2xl shadow-black/25 sm:left-0 sm:px-5 sm:py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff775e]/15 text-[#c74f3c]"><Star className="h-5 w-5 fill-current" /></span>
            <span><span className="block text-sm font-semibold">{isPersian ? 'کیفیت' : 'Quality'}</span><span className="block text-xs text-[#718093]">{isPersian ? 'تجربه واقعی' : 'Real experiences'}</span></span>
          </div>
          <div className="trust-float trust-float-b absolute right-[1%] top-[22%] flex items-center gap-3 rounded-2xl border border-white/15 bg-[#243349] px-4 py-3 text-white shadow-2xl shadow-black/25 sm:right-0 sm:px-5 sm:py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#ffad91]"><BadgeCheck className="h-5 w-5" /></span>
            <span><span className="block text-sm font-semibold">{isPersian ? 'خدمات' : 'Service'}</span><span className="block text-xs text-white/55">{isPersian ? 'آنچه اهمیت دارد' : 'The details that matter'}</span></span>
          </div>
          <div className="trust-float trust-float-c absolute bottom-[18%] left-[12%] flex items-center gap-3 rounded-2xl border border-white/15 bg-[#243349] px-4 py-3 text-white shadow-2xl shadow-black/25 sm:bottom-[15%] sm:left-[8%] sm:px-5 sm:py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff775e]/15 text-[#ffad91]"><MessageCircle className="h-5 w-5" /></span>
            <span><span className="block text-sm font-semibold">{isPersian ? 'نظر خریداران' : 'Shopper notes'}</span><span className="block text-xs text-white/55">{isPersian ? 'دیدگاه‌های متنوع' : 'Different perspectives'}</span></span>
          </div>
          <div className="trust-float trust-float-d absolute bottom-[17%] right-[8%] flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#ff775e] text-[#182436] shadow-xl sm:bottom-[13%] sm:right-[6%] sm:h-16 sm:w-16">
            <Heart className="h-6 w-6 fill-current" />
          </div>
          <div className="absolute bottom-[2%] end-[18%] flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white/75 backdrop-blur-sm">
            <ArrowDownLeft className="h-4 w-4 text-[#ffad91]" />
            {isPersian ? 'جستجو · مقایسه · انتخاب' : 'Search · compare · decide'}
          </div>
        </div>
      </div>
    </section>
  );
};
