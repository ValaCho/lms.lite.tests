import dotenv from 'dotenv';
import path from 'node:path';

// Locally the variables come from .env. On CI there is no .env file: they come from GitHub secrets.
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
