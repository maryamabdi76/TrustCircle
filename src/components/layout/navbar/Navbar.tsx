'use client';

import { setCookie } from 'cookies-next';
import { LayoutDashboard, LogOut, User } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Logo } from '@/components/icons/Logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';
import { PATHS } from '@/constants/PATHS';

import { MobileMenu } from './MobileMenu';
import { ToggleLanguageIcon } from './ToggleLanguage';
import { ToggleThemeIcon } from './ToggleTheme';

export const Navbar = () => {
  const t = useTranslations('Navbar');
  const tAuth = useTranslations('Auth');
  const router = useRouter();
  const { data: session, status: sessionStatus } = useSession();
  const { theme, setTheme } = useTheme();
  const locale = useLocale();

  const toggleLanguage = () => {
    const newLocale = locale === 'en' ? 'fa' : 'en';
    setCookie('NEXT_LOCALE', newLocale, { path: '/' });
    window.location.reload();
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-12">
        <Link href={PATHS.LANDING.ROOT} className="flex items-center gap-2">
          <Logo
            width={36}
            height={36}
            fill={theme === 'dark' ? '#fff' : '#000'}
          />
          <span className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
            {t('title')}
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            asChild
            className="hidden px-3 text-slate-600 hover:text-emerald-700 dark:text-slate-300 md:inline-flex"
          >
            <Link href={PATHS.BUSINESSES.ROOT}>{t('businesses')}</Link>
          </Button>
          <Button
            variant="ghost"
            asChild
            className="hidden px-3 text-slate-600 hover:text-emerald-700 dark:text-slate-300 md:inline-flex"
          >
            <Link href={PATHS.REVIEWS.WRITE('new')}>{t('writeReview')}</Link>
          </Button>

          <div className="md:hidden">
            <MobileMenu />
          </div>
          {sessionStatus === 'loading' ? (
            <Skeleton className="size-8 rounded-full" />
          ) : session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={session?.user?.image || undefined}
                      alt={session?.user?.name || ''}
                    />
                    <AvatarFallback>
                      {session?.user.name?.charAt(0) || <User />}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => router.push(PATHS.PROFILE.ROOT)}
                >
                  {t('profile')}
                  <DropdownMenuShortcut>
                    <LayoutDashboard size={15} />
                  </DropdownMenuShortcut>
                </DropdownMenuItem>

                <DropdownMenuItem onClick={toggleLanguage}>
                  {t('language')}
                  <DropdownMenuShortcut>
                    {locale === 'en' ? 'EN' : 'FA'}
                  </DropdownMenuShortcut>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                >
                  {t('theme')}
                  <DropdownMenuShortcut>
                    <ToggleThemeIcon />
                  </DropdownMenuShortcut>
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => signOut()}>
                  {tAuth('signOut')}
                  <DropdownMenuShortcut>
                    <LogOut size={15} />
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button
                variant="outline"
                className="hidden cursor-pointer px-2 md:flex"
                onClick={toggleLanguage}
              >
                <ToggleLanguageIcon />
                <span className="text-xs">{locale === 'en' ? 'EN' : 'FA'}</span>
              </Button>
              <Button
                variant="outline"
                className="hidden cursor-pointer px-2 md:flex"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                <ToggleThemeIcon />
              </Button>
              <Button
                className="hidden rounded-full px-4 md:flex"
                variant="outline"
                asChild
              >
                <Link href={PATHS.SIGNIN.ROOT}>{t('loginRegister')}</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
