import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { request } from '@playwright/test';
import { env } from '../../config/env';
import { ProdutosClient } from '../clients/produtos.client';
import { CustomWorld } from './world';

setDefaultTimeout(env.timeout * 2);

Before(async function (this: CustomWorld) {
  this.request = await request.newContext({ baseURL: env.baseUrl, timeout: env.timeout });
  this.produtos = new ProdutosClient(this.request);
});

After(async function (this: CustomWorld) {
  await this.request.dispose();
});
