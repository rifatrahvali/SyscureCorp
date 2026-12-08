function isRecord(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

export function isJsonValue(value: unknown, ancestors = new Set<object>(), depth = 0): boolean {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return true;
  if (typeof value === 'number') return Number.isFinite(value);
  if (depth > 64 || typeof value !== 'object' || ancestors.has(value)) return false;
  if (!Array.isArray(value) && !isRecord(value)) return false;
  // JSON olmayan sembol ve enumerable olmayan alanların sessizce kaybolmasına izin verme.
  if (Reflect.ownKeys(value).some(key => {
    if (typeof key === 'symbol') return true;
    if (Array.isArray(value) && key === 'length') return false;
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    if (!descriptor?.enumerable || !Object.hasOwn(descriptor, 'value')) return true;
    return Array.isArray(value) && (!/^(0|[1-9]\d*)$/.test(key) || Number(key) >= value.length);
  })) return false;
  ancestors.add(value);
  const values = Array.isArray(value) ? Array.from(value) : Object.values(value);
  const valid = values.every(item => isJsonValue(item, ancestors, depth + 1));
  ancestors.delete(value);
  return valid;
}
