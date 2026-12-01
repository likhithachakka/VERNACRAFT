const PLACEHOLDER_KEY_PATTERN = /^(your|replace|change|placeholder|my)([_\s-].*)?$/i;

export function getConfiguredApiKey(value: string | undefined): string | undefined {
  const key = value?.trim();
  if (!key || key.length <= 10 || PLACEHOLDER_KEY_PATTERN.test(key)) {
    return undefined;
  }
  return key;
}
