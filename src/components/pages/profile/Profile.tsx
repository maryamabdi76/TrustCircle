'use client';

import { ArrowRight, Compass, Loader2, LogOut, MessageSquareText, Star, User } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PATHS } from '@/constants/PATHS';
import { useGetReviews } from '@/hooks/useReviews';

export default function Profile() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations('Profile');
  const tNav = useTranslations('Navbar');
  const [activeTab, setActiveTab] = useState('overview');
  const { data: userReviews, isPending } = useGetReviews({
    userId: session?.user.id,
  });

  if (status === 'loading') {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!session) {
    router.push(PATHS.SIGNIN.ROOT);
    return null;
  }

  const reviewsWritten = userReviews?.data.content.length ?? 0;

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-[#c74f3c]">TrustCircle / {t('overview')}</p>
        <h1 className="text-3xl font-semibold tracking-[-.04em] sm:text-4xl">{t('overview')}</h1>
      </div>
      <Card className="page-transition overflow-hidden rounded-[2rem] border-[#e7dfd2] shadow-[0_20px_60px_rgba(24,36,54,.06)] dark:border-slate-800">
        <div className="relative overflow-hidden bg-[#182436] px-6 py-8 text-white sm:px-9 sm:py-10">
          <div className="absolute -end-10 -top-32 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -end-1 top-[-7rem] h-56 w-56 rounded-full border border-[#ff775e]/35" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 ring-4 ring-white/10">
              <AvatarImage
                src={session?.user.image || undefined}
                alt={session?.user.name || ''}
              />
              <AvatarFallback>
                {session?.user.name?.charAt(0) || (
                  <User className="h-10 w-10" />
                )}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl text-white">{session?.user.name}</CardTitle>
              <CardDescription className="mt-1 text-white/60">{session?.user.email}</CardDescription>
            </div>
          </div>
            <Button variant="outline" className="w-fit border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white" onClick={() => signOut()}><LogOut className="me-2 h-4 w-4" />{t('signOut')}</Button>
          </div>
        </div>
        <CardContent className="p-5 sm:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-7 h-auto rounded-full bg-[#f2eee6] p-1 dark:bg-white/5">
              <TabsTrigger value="overview">{t('overview')}</TabsTrigger>
              <TabsTrigger value="reviews">{t('reviews')}</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_2fr]">
                <Card className="surface-lift overflow-hidden border-[#e7dfd2] bg-[#fffaf2] dark:border-slate-800 dark:bg-slate-900">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t('reviewsWritten')}</CardTitle>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff775e]/15 text-[#c74f3c]"><Star className="h-4 w-4" /></span>
                  </CardHeader>
                  <CardContent><div className="text-4xl font-semibold tracking-tight">{isPending ? '…' : reviewsWritten}</div><p className="mt-2 text-sm text-muted-foreground">{t('reviews')}</p></CardContent>
                </Card>
                <Card className="border-[#e7dfd2] dark:border-slate-800">
                  <CardContent className="flex h-full flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
                    <div><p className="text-lg font-semibold">{tNav('businesses')}</p><p className="mt-1 text-sm text-muted-foreground">{t('discoveryHint')}</p><Button asChild variant="link" className="mt-3 h-auto p-0 text-[#c74f3c]"><Link href={PATHS.BUSINESSES.ROOT}>{tNav('businesses')}<ArrowRight className="ms-2 h-4 w-4" /></Link></Button></div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#182436] text-[#ffad91]"><Compass className="h-5 w-5" /></span>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="reviews">
              {isPending ? (
                <div className="flex justify-center">
                  <Loader2 className="w-6 h-6 animate-spin" />
                </div>
              ) : userReviews?.data.content.length ? (
                <div className="space-y-4">
                  {userReviews?.data.content.map((review) => (
                    <Card key={review.id} className="surface-lift border-[#e7dfd2] dark:border-slate-800">
                      <CardHeader>
                        <CardTitle>{review.title}</CardTitle>
                        <CardDescription>
                          {new Date(review.createdAt).toLocaleDateString()}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>{review.content}</p>
                        <div className="flex items-center mt-2">
                          <Star className="me-1 h-4 w-4 fill-[#ff775e] text-[#ff775e]" />
                          <span>{review.rating}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#d9cdbb] px-5 py-12 text-center"><span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#ff775e]/15 text-[#c74f3c]"><MessageSquareText className="h-5 w-5" /></span><p className="font-medium">{t('noReviews')}</p><Button variant="link" className="mt-2 text-[#c74f3c]" onClick={() => router.push(PATHS.BUSINESSES.ROOT)}>{t('reviews')}<ArrowRight className="ms-2 h-4 w-4" /></Button></div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
