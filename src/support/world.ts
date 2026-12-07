import { World, setWorldConstructor, IWorldOptions } from '@cucumber/cucumber';
import { APIRequestContext, APIResponse } from '@playwright/test';
import { ProdutosClient } from '../clients/produtos.client';
import { ProdutoInput } from '../data/produto.factory';

export class CustomWorld extends World {
  request!: APIRequestContext;
  produtos!: ProdutosClient;
  response!: APIResponse;
  body: any;
  produtoEnviado?: ProdutoInput;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async guardarResposta(res: APIResponse): Promise<void> {
    this.response = res;
    this.body = await res.json();
  }
}

setWorldConstructor(CustomWorld);
