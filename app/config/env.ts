import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true });

export const env = {
  BASEURL: process.env.BASEURL,
};
