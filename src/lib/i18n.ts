import en from '@/content/en.json';

export const content = en;

// Helper for simple interpolations if needed
export function t(key: string, replacements?: Record<string, string | number>) {
  const keys = key.split('.');
  let value: any = content;

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      return key;
    }
  }

  if (typeof value !== 'string') return key;

  if (replacements) {
    Object.entries(replacements).forEach(([k, v]) => {
      value = value.replace(`{${k}}`, String(v));
    });
  }

  return value;
}
