import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Kind Vest',
    short_name: 'KindVest',
    description:
      'Master the markets and risk nothing. A gamified paper-trading simulator with real market data.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    theme_color: '#0a0a0f',
    background_color: '#0a0a0f',
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
