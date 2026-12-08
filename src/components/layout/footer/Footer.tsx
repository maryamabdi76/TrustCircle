'use client';

import { ArrowUpRight, Facebook, Instagram, Linkedin, ShieldCheck, Twitter } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

import { PATHS } from '@/constants/PATHS';

export const Footer = () => {
  const t = useTranslations('Footer');

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#182436] text-white">
      <div className="pointer-events-none absolute -end-24 -top-32 h-80 w-80 rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -end-5 -top-24 h-64 w-64 rounded-full border border-[#ff775e]/15" />
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          {/* About Section */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 font-semibold text-white"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff775e] text-[#182436]"><ShieldCheck className="h-5 w-5" /></span>{t('title')}</h3>
            <p className="max-w-xs text-sm leading-6 text-white/60">{t('description')}</p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[.16em] text-[#ffad91]">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="#"
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {t('aboutUs')}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {t('howItWorks')}
                </Link>
              </li>
              <li>
                <Link
                  href={PATHS.REVIEWS.ROOT}
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {t('reviews')}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {t('contactUs')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Section */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[.16em] text-[#ffad91]">{t('legal')}</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="#"
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {t('termsOfService')}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {t('privacyPolicy')}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {t('cookiePolicy')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media Section */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[.16em] text-[#ffad91]">
              {t('followUs')}
            </h4>
            <div className="flex gap-2">
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-[#ff775e] hover:bg-[#ff775e] hover:text-[#182436]"
              >
                <Facebook className="h-6 w-6" />
              </Link>
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-[#ff775e] hover:bg-[#ff775e] hover:text-[#182436]"
              >
                <Twitter className="h-6 w-6" />
              </Link>
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-[#ff775e] hover:bg-[#ff775e] hover:text-[#182436]"
              >
                <Instagram className="h-6 w-6" />
              </Link>
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-[#ff775e] hover:bg-[#ff775e] hover:text-[#182436]"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>{t('copyright', { year: new Date().getFullYear() })}</p>
          <Link href={PATHS.BUSINESSES.ROOT} className="inline-flex items-center gap-2 transition-colors hover:text-white">{t('reviews')}<ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </footer>
  );
};
