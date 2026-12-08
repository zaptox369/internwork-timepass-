/**
 * Formats a direct images.unsplash.com/photo-... URL with crop and quality params.
 * Returns an empty string if the URL is empty or not a direct Unsplash photo URL,
 * allowing UI components to render a grey placeholder fallback.
 */
export function unsplashImg(url, width = 800) {
  if (!url || typeof url !== 'string') {
    return '';
  }
  if (url.startsWith('/')) {
    return url;
  }
  if (!url.startsWith('https://images.unsplash.com/photo-')) {
    return '';
  }
  const base = url.split('?')[0];
  return `${base}?auto=format&fit=crop&w=${width}&q=80`;
}

export const HERO_IMAGE_URL = '/hero-editorial.jpg';
