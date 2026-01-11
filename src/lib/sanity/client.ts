import { createClient } from 'next-sanity';
import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'dummy';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_TOKEN;

// Base client configuration
// Note: stega should NOT be enabled globally - only in draft/preview mode
const baseConfig = {
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  useCdn: process.env.NODE_ENV === 'production',
  token: token || undefined,
  studioUrl: process.env.NEXT_PUBLIC_SITE_URL ? `${process.env.NEXT_PUBLIC_SITE_URL}/studio` : '/studio',
  // Disable stega globally - it will only be enabled in preview/draft mode
  stega: {
    enabled: false,
    studioUrl: process.env.NEXT_PUBLIC_SITE_URL ? `${process.env.NEXT_PUBLIC_SITE_URL}/studio` : '/studio',
  },
} as const;

// Production client (with CDN) - default export for backward compatibility
export const client = createClient(baseConfig);

// Helper function to get a preview client (for use in server components)
// Call this from server components that need draft support
export function getPreviewClient() {
  return createClient({
    ...baseConfig,
    useCdn: false,
    perspective: 'previewDrafts',
    token: token || undefined, // Required for drafts
    stega: {
      enabled: true,
      studioUrl: process.env.NEXT_PUBLIC_SITE_URL ? `${process.env.NEXT_PUBLIC_SITE_URL}/studio` : '/studio',
    },
  });
}

const builder = createImageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export default client;
