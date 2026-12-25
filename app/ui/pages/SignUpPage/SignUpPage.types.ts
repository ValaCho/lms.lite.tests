import type { Credentials } from '@app/api/authApi';

export type SignUpData = Credentials & { name: string };
export type SignUpField = keyof SignUpData;
