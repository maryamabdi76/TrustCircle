import { ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { PATHS } from '@/constants/PATHS';

export const Cta = () => {
  const t = useTranslations('LandingPage');
  const locale = useLocale();

  return (
    <section className="bg-[#ff775e] py-16 text-[#182436] sm:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]">{locale === 'fa' ? 'قدم بعدی شما' : 'Your next step'}</p>
          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
            {t('cta.title')}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-7 text-[#182436]/75">
            {t('cta.subtitle')}
          </p>
        </div>
          <Button
            size="lg" className="h-14 w-fit rounded-full bg-[#182436] px-7 text-base text-white hover:bg-[#26374e]"
            asChild
          >
            <Link href={PATHS.BUSINESSES.ROOT}>{t('cta.button')}<ArrowRight className="ms-3 h-4 w-4" /></Link>
          </Button>
      </div>
    </section>
  );
};
