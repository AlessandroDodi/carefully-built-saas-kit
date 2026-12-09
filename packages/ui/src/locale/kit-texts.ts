import { resolveKitTexts } from './kit-texts-core';
import { useKitLocale } from './kit-locale';

import type { KitTextOverrides, KitTexts } from './kit-texts-core';

export * from './kit-texts-core';

export function useKitTexts<T extends object>(
  texts: KitTexts<T>,
  overrides?: KitTextOverrides<T>,
): T {
  return resolveKitTexts(texts, useKitLocale(), overrides);
}
