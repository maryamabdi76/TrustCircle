import { useTranslations } from 'next-intl';

import BusinessFilters from '@/components/pages/business/BusinessFilters';
import BusinessList from '@/components/pages/business/businessList/BusinessList';

export default function BusinessesPage() {
  const t = useTranslations('Business');

  return (
    <div className="min-h-[70vh] bg-[#f7f3ea] dark:bg-[#111a28]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-9 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#c74f3c]">TrustCircle / Directory</p>
          <h1 className="text-4xl font-semibold tracking-[-0.045em] text-[#182436] dark:text-white sm:text-5xl">{t('businesses')}</h1>
          <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">{t('searchByName')}</p>
        </div>
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
          <BusinessFilters className="w-full" />
          <BusinessList className="w-full" />
        </div>
      </div>
    </div>
  );
}
