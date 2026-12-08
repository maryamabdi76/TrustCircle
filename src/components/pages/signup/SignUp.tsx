'use client';

import type React from 'react';

import { ArrowUpRight, ChromeIcon, ShieldCheck, Sparkles } from 'lucide-react';
import { signIn } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PATHS } from '@/constants/PATHS';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const t = useTranslations('Auth');
  const isPersian = useLocale() === 'fa';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to your API to create a new user
    console.log('Sign up data:', { name, email, password });
    // For now, we'll just sign in the user after "creating" the account
    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
    });

    if (result?.error) {
      console.error(result.error);
    } else {
      router.push('/');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#f7f3ea] px-4 py-8 dark:bg-[#111a28] sm:px-8 sm:py-12">
      <div className="page-transition mx-auto grid min-h-[680px] max-w-6xl overflow-hidden rounded-[2rem] border border-[#e7dfd2] bg-white shadow-[0_30px_90px_rgba(24,36,54,.09)] dark:border-slate-800 dark:bg-slate-950 lg:grid-cols-[.9fr_1.1fr]">
        <aside className="relative hidden overflow-hidden bg-[#182436] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
          <div className="absolute -end-24 -top-20 h-80 w-80 animate-pulse rounded-full border border-white/10 motion-reduce:animate-none" />
          <div className="absolute -bottom-28 -start-20 h-96 w-96 rounded-full border border-[#ff775e]/35" />
          <div className="relative flex items-center gap-3 text-sm font-semibold"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff775e] text-[#182436]"><ShieldCheck className="h-5 w-5" /></span>TrustCircle</div>
          <div className="relative max-w-md">
            <Sparkles className="mb-6 h-7 w-7 text-[#ffad91]" />
            <h2 className="text-4xl font-semibold leading-tight tracking-[-.04em]">{isPersian ? 'تجربه شما می‌تواند کمک کند.' : 'Your experience can help someone choose.'}</h2>
            <p className="mt-5 text-base leading-7 text-white/65">{isPersian ? 'به جامعه‌ای بپیوندید که تجربه‌های واقعی را به اشتراک می‌گذارد.' : 'Join a community that shares real customer experiences.'}</p>
          </div>
          <div className="relative flex items-center justify-between border-t border-white/15 pt-5 text-sm text-white/60"><span>{isPersian ? 'یک تجربه، انتخاب بهتر' : 'One experience. A better choice.'}</span><ArrowUpRight className="h-4 w-4" /></div>
        </aside>
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
          <div className="w-full max-w-md">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-[#c74f3c]">{isPersian ? 'شروع کنید' : 'Get started'}</p>
            <h1 className="text-3xl font-semibold tracking-[-.04em] text-[#182436] dark:text-white sm:text-4xl">{t('signUp')}</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{t('signUpDescription')}</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">{t('name')}</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{t('email')}</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t('password')}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="h-12 w-full rounded-xl bg-[#182436] text-white hover:bg-[#26374e] dark:bg-[#ff775e] dark:text-[#182436]">
              {t('signUp')}
            </Button>
          </form>
          <div className="mt-6 flex justify-center text-sm">
            <Link
              href={PATHS.SIGNIN.ROOT}
              className="text-[#c74f3c] hover:underline"
            >
              {t('alreadyHaveAccount')}
            </Link>
          </div>
          <div className="relative mt-8 w-full">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                {t('orContinueWith')}
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            className="mt-5 h-12 w-full rounded-xl"
            onClick={() => signIn('google')}
          >
            <ChromeIcon className="mr-2" />
            {t('signUpWithGoogle')}
          </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
