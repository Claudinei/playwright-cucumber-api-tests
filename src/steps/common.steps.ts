import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Then('o status da resposta deve ser {int}', async function (this: CustomWorld, status: number) {
  expect(this.response.status()).toBe(status);
});
