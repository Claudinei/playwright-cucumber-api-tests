import { APIResponse } from '@playwright/test';
import { BaseClient } from './base.client';
import { ProdutoInput } from '../data/produto.factory';

export class ProdutosClient extends BaseClient {
  private readonly path = '/products';

  async listar(params: { limit?: number; skip?: number } = {}): Promise<APIResponse> {
    const res = await this.request.get(this.path, { params });
    return this.log('GET', this.path, res);
  }

  async buscarPorId(id: number): Promise<APIResponse> {
    const url = `${this.path}/${id}`;
    return this.log('GET', url, await this.request.get(url));
  }

  async pesquisar(termo: string): Promise<APIResponse> {
    const url = `${this.path}/search`;
    return this.log('GET', url, await this.request.get(url, { params: { q: termo } }));
  }

  async criar(produto: ProdutoInput): Promise<APIResponse> {
    const url = `${this.path}/add`;
    return this.log('POST', url, await this.request.post(url, { data: produto }));
  }

  async atualizar(id: number, dados: Partial<ProdutoInput>): Promise<APIResponse> {
    const url = `${this.path}/${id}`;
    return this.log('PUT', url, await this.request.put(url, { data: dados }));
  }

  async deletar(id: number): Promise<APIResponse> {
    const url = `${this.path}/${id}`;
    return this.log('DELETE', url, await this.request.delete(url));
  }
}
