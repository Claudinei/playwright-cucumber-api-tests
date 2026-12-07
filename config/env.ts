import 'dotenv/config';

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://dummyjson.com',
  timeout: Number(process.env.TIMEOUT ?? 10000),
};
