// client/createEmotionCache.js
import createCache from '@emotion/cache';

// prepend: true means MUI styles are loaded first, avoiding style conflicts
export default function createEmotionCache() {
  return createCache({ key: 'css', prepend: true });
}
