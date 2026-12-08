import { Star } from 'lucide-react';
import { useLocale } from 'next-intl';
import Image from 'next/image';

import { InstagramLink } from '@/components/common/instagramLink/InstagramLink';
import { WebsiteLink } from '@/components/common/websiteLink/WebsiteLink';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { categories } from '@/data/categories';

import type { IBusiness } from '@/interfaces/business';
interface BusinessPreviewProps {
  business: IBusiness;
  className?: string;
}

export function BusinessPreview({ business, className }: BusinessPreviewProps) {
  const locale = useLocale();
  const businessCategory =
    (locale === 'fa'
      ? categories.find((c) => c.name === business.category)?.nameFA
      : categories.find((c) => c.name === business.category)?.name) ||
    business.category;

  return (
    <Card
      className={`surface-lift overflow-hidden rounded-2xl border-[#e7dfd2] shadow-sm dark:border-slate-800 ${className ?? ''}`}
    >
      <CardContent className="p-6">
        <div className="flex items-start gap-5">
          <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl bg-[#f7f3ea] sm:h-24 sm:w-24">
            <Image
              src={business.logo || '/placeholder.svg?height=96&width=96'}
              alt={business.name}
              className="object-cover"
              fill
              sizes="96px"
            />
          </div>
          <div className="flex-grow min-w-0">
            <h2 className="mb-2 truncate text-xl font-semibold tracking-tight sm:text-2xl">
              {business.name}
            </h2>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-2 py-1">
                <Star className="me-1 h-4 w-4 fill-[#ff775e] text-[#ff775e]" />
                <span className="font-medium">
                  {business.score?.toFixed(1)}
                </span>
              </div>
              <Badge variant="secondary">{businessCategory}</Badge>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              {business.websiteUrl && (
                <WebsiteLink websiteUrl={business.websiteUrl} />
              )}
              {business.instagram && (
                <InstagramLink username={business.instagram} />
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
