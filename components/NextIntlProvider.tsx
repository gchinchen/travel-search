'use client'

import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'

export function NextIntlProvider({ children, locale }: { children: React.ReactNode; locale: string }) {
  const locales = ['ja', 'zh', 'en']
  
  if (!locales.includes(locale)) notFound()

  return (
    <NextIntlClientProvider locale={locale}>
      {children}
    </NextIntlClientProvider>
  )
}