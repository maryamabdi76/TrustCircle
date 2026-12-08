import { useTranslations } from 'next-intl';

import BusinessFilters from '@/components/pages/business/BusinessFilters';
import BusinessList from '@/components/pages/business/businessList/BusinessList';

export default function BusinessesPage() {
  const t = useTranslations('Business');

  return (
    <div className="min-h-[70vh] bg-[#f7f8f6] dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-9 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">TrustCircle directory</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">{t('businesses')}</h1>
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
