import type { Metadata } from 'next';

export function pageMetadata(
  title: string,
  description: string,
  url: string,
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      images: ['https://ac.goit.global/fullstack/react/notehub-og-meta.jpg'],
    },
  };
}
