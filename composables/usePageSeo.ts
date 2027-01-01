export interface PageSeoOptions {
  title: string;
  description: string;
  path?: string;
}

export function usePageSeo(options: PageSeoOptions): void {
  const ogImage = "/og.png";
  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogImage,
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: ogImage,
  });
}
