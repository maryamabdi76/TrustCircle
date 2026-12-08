'use client';

import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';

import { AuthPrompt } from '@/components/common/authPrompt/AuthPrompt';
import { BusinessPreview } from '@/components/common/businessPreview/BusinessPreview';
import { BusinessSelect } from '@/components/common/businessSelect/BusinessSelect ';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FileUpload } from '@/components/ui/file-upload';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

import { StarRating } from '../starRaring/StarRating';
import { useWriteReview } from './useWriteReview';
import { WriteReviewSkeleton } from './WriteReviewSkeleton';

export default function WriteReview() {
  const params = useParams<{ businessId: string }>();
  const t = useTranslations('Reviews');
  const {
    business,
    content,
    control,
    form,
    isLoading,
    isSubmitting,
    session,
    sessionStatus,
    handleSelectBusiness,
    handleSubmit,
  } = useWriteReview(params.businessId);

  if (sessionStatus === 'loading' || isLoading) return <WriteReviewSkeleton />;

  return (
    <div className="min-h-[75vh] bg-[#f7f3ea] px-4 py-10 dark:bg-[#111a28] md:px-8 md:py-14">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="page-transition pb-1">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-[#c74f3c]">TrustCircle / {t('writeReview')}</p>
          <h1 className="text-3xl font-semibold tracking-[-.04em] sm:text-4xl">{t('writeReview')}</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{t('shareYourExperience')}</p>
        </div>
        {business ? (
          <BusinessPreview business={business} />
        ) : (
          <div className="flex flex-col gap-2">
            <BusinessSelect onSelect={handleSelectBusiness} />
            {!business && (
              <p className="text-sm text-destructive">
                {t('pleaseSelectBusiness')}
              </p>
            )}
          </div>
        )}

        <Card className="page-transition overflow-hidden rounded-3xl border-[#e7dfd2] bg-white shadow-[0_20px_60px_rgba(24,36,54,.05)] dark:border-slate-800 dark:bg-slate-900">
          <CardHeader className="border-b border-[#e7dfd2] bg-[#fffaf2] px-6 py-6 dark:border-slate-800 dark:bg-white/[0.03] sm:px-8">
            <CardTitle className="text-xl">{t('writeReview')}</CardTitle>
            <CardDescription>{t('shareYourExperience')}</CardDescription>
          </CardHeader>
          <CardContent className="p-6 sm:p-8">
            <Form {...form}>
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Star Rating Field */}
                <FormField
                  control={control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <StarRating
                          disabled={!business}
                          name={field.name}
                          control={control}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Review Title Field */}
                <FormField
                  control={control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('reviewTitle')}</FormLabel>
                      <FormControl>
                        <Input
                          disabled={!business}
                          {...field}
                          placeholder={t('reviewTitlePlaceholder')}
                          maxLength={100}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Review Content Field */}
                <FormField
                  control={control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('reviewContent')}</FormLabel>
                      <FormControl>
                        <Textarea
                          disabled={!business}
                          {...field}
                          placeholder={t('reviewContentPlaceholder')}
                          maxLength={1000}
                        />
                      </FormControl>
                      <div className="text-sm text-muted-foreground text-right">
                        {content.length}/1000
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Image Upload Field */}
                <FormField
                  control={control}
                  name="images"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('uploadImages')}</FormLabel>
                      <FormControl>
                        <div className="space-y-2">
                          <FileUpload
                            disabled={!business || isSubmitting}
                            value={field.value}
                            onChange={field.onChange}
                            maxFiles={5}
                          />
                          {field.value.length > 0 && (
                            <p className="text-sm text-muted-foreground">
                              {t('imagesUploaded', {
                                count: field.value.length,
                              })}
                            </p>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit Button or Auth Prompt */}
                {session ? (
                  <Button
                    type="submit"
                    className="h-12 w-full rounded-xl bg-[#182436] text-base text-white hover:bg-[#26374e] dark:bg-[#ff775e] dark:text-[#182436]"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      t('submitReview')
                    )}
                  </Button>
                ) : (
                  <AuthPrompt message={t('signInToWriteReview')} />
                )}
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
