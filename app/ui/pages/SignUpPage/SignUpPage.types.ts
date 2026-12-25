import type { Credentials } from '../../../api/authApi';

export type SignUpData = Credentials & { name: string };
export type SignUpField = keyof SignUpData;
