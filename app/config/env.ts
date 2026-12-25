import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true });

function required(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is not set. Add it to .env (see .env.example) or to the repository secrets on CI.`);
  }

  return value;
}

export const env = {
  BASEURL: required('BASEURL'),
  ADMIN_PASSWORD: required('ADMIN_PASSWORD'),
  STUDENT_PASSWORD: required('STUDENT_PASSWORD'),
};
