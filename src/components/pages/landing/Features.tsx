import { ArrowUpRight, BadgeCheck, MessageCircle, Search, Star } from 'lucide-react';
import { useTranslations } from 'next-intl';

const featureIcons = {
  authenticReviews: MessageCircle,
  shopRatings: Star,
  communityFeedback: BadgeCheck,
  enhanceShopping: Search,
};

export const Features = () => {
  const t = useTranslations('LandingPage');

  const features = ['authenticReviews', 'shopRatings', 'communityFeedback', 'enhanceShopping'];

  return (
    <section className="bg-[#f7f3ea] py-20 text-[#182436] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#c74f3c]">{t('features.eyebrow')}</p>
            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">{t('features.title')}</h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-[#657080]">{t('features.intro')}</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {features.map((id, index) => {
            const Icon = featureIcons[id as keyof typeof featureIcons];
            return (
              <article key={id} className="group flex min-h-56 flex-col justify-between rounded-2xl border border-[#e7dfd2] bg-white p-7 transition-transform hover:-translate-y-1 sm:p-9">
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff0eb] text-[#c74f3c]"><Icon className="h-5 w-5" /></span>
                  <span className="text-sm font-medium text-[#a3a09a]">0{index + 1}</span>
                </div>
                <div className="mt-8 flex items-end justify-between gap-5">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{t(`features.${id}.title`)}</h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-[#657080]">{t(`features.${id}.description`)}</p>
                  </div>
                  <ArrowUpRight className="mb-1 h-5 w-5 shrink-0 text-[#c74f3c] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
