// The random part keeps names unique when workers or projects run in parallel
export const uniqueStamp = (): string =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const uniqueName = (prefix = 'AT'): string => `${prefix}-${uniqueStamp()}`;
