import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ requestLocale }) => {
  // requestLocale is a promise in next-intl 4.x
  const locale = (await requestLocale) || 'en';

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
