export const uniqueStamp = (): string =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const uniqueName = (prefix = 'Automation'): string => `${prefix}-${uniqueStamp()}`;
