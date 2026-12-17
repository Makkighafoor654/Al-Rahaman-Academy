import { createClient } from 'next-sanity';

export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01',
  useCdn: false,
};

export const sanityClient = createClient(sanityConfig);
export const sanityWriteClient = createClient({
  ...sanityConfig,
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});
