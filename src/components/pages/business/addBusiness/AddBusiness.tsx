'use client';

import { Loader2 } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { AuthPrompt } from '@/components/common/authPrompt/AuthPrompt';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { useAddBusiness } from './useAddBusiness';

export const AddBusiness = () => {
  const t = useTranslations('Business');
  const locale = useLocale();
  const {
    control,
    filteredCategories,
    form,
    isSubmitting,
    session,
    searchQuery,
    handleSubmit,
    setSearchQuery,
  } = useAddBusiness();

  return (
    <div className="mx-auto min-h-[75vh] max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-[#c74f3c]">TrustCircle / {t('addNewBusiness')}</p>
          <h1 className="text-3xl font-semibold tracking-[-.04em] sm:text-4xl">{t('addNewBusiness')}</h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">{t('addNewBusinessDescription')}</p>
        </div>
      <Card className="page-transition overflow-hidden rounded-[1.75rem] border-[#e7dfd2] shadow-[0_20px_60px_rgba(24,36,54,.06)] dark:border-slate-800">
        <CardHeader className="border-b border-[#e7dfd2] bg-[#fffaf2] px-6 py-6 dark:border-slate-800 dark:bg-white/[0.03] sm:px-8">
          <CardTitle className="text-xl">{t('addBusiness')}</CardTitle>
          <CardDescription>{t('addNewBusinessDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={handleSubmit} className="space-y-7">
              <FormField
                control={control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('businessName')}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>
                      {t('businessNameDescription')}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('category')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('selectCategory')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="max-h-80 w-full overflow-y-auto">
                        <div className="p-2 sticky top-0 bg-white dark:bg-gray-900 z-10">
                          <Input
                            placeholder={t('searchBusiness')}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                          />
                        </div>
                        {filteredCategories.map((category) => (
                          <SelectItem key={category.name} value={category.name}>
                            {locale === 'fa' ? category.nameFA : category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      {t('categoryDescription')}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={control}
                name="instagram"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('instagramId')}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>
                      {t('instagramIdDescription')}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={control}
                name="websiteUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('website')}</FormLabel>
                    <FormControl>
                      <Input {...field} type="url" />
                    </FormControl>
                    <FormDescription>{t('websiteDescription')}</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <CardFooter className="px-0 pb-0 pt-3">
                {/* Submit Button or Auth Prompt */}
                {session ? (
                  <Button
                    type="submit"
                    className="h-12 w-full rounded-xl bg-[#182436] text-base text-white hover:bg-[#26374e] dark:bg-[#ff775e] dark:text-[#182436]"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {t('adding')}
                      </>
                    ) : (
                      t('addBusiness')
                    )}
                  </Button>
                ) : (
                  <AuthPrompt message={t('signInToAddBusiness')} />
                )}
              </CardFooter>
            </form>
          </Form>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};
