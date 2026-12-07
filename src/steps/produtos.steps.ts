import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { produtoSchema, listaProdutosSchema } from '../schemas/produto.schema';
import { criarProdutoValido } from '../data/produto.factory';

When('eu listo os produtos', async function (this: CustomWorld) {
  await this.guardarResposta(await this.produtos.listar());
});

When('eu listo os produtos com limite {int} e skip {int}', async function (this: CustomWorld, limit: number, skip: number) {
  await this.guardarResposta(await this.produtos.listar({ limit, skip }));
});

When('eu busco o produto com id {int}', async function (this: CustomWorld, id: number) {
  await this.guardarResposta(await this.produtos.buscarPorId(id));
});

When('eu pesquiso produtos pelo termo {string}', async function (this: CustomWorld, termo: string) {
  await this.guardarResposta(await this.produtos.pesquisar(termo));
});

When('eu crio um produto com dados válidos', async function (this: CustomWorld) {
  this.produtoEnviado = criarProdutoValido();
  await this.guardarResposta(await this.produtos.criar(this.produtoEnviado));
});

When('eu atualizo o título do produto {int} para {string}', async function (this: CustomWorld, id: number, titulo: string) {
  await this.guardarResposta(await this.produtos.atualizar(id, { title: titulo }));
});

When('eu deleto o produto {int}', async function (this: CustomWorld, id: number) {
  await this.guardarResposta(await this.produtos.deletar(id));
});

Then('a resposta deve respeitar o contrato de lista de produtos', async function (this: CustomWorld) {
  expect(() => listaProdutosSchema.parse(this.body)).not.toThrow();
});

Then('a resposta deve conter {int} produtos', async function (this: CustomWorld, qtd: number) {
  expect(this.body.products).toHaveLength(qtd);
});

Then('a resposta deve conter pelo menos 1 produto', async function (this: CustomWorld) {
  expect(this.body.products.length).toBeGreaterThan(0);
});

Then('o produto retornado deve ter o id {int}', async function (this: CustomWorld, id: number) {
  expect(this.body.id).toBe(id);
});

Then('o produto deve respeitar o contrato', async function (this: CustomWorld) {
  expect(() => produtoSchema.parse(this.body)).not.toThrow();
});

Then('a mensagem de erro deve conter {string}', async function (this: CustomWorld, texto: string) {
  expect(this.body.message).toContain(texto);
});

Then('o produto criado deve ter o título enviado', async function (this: CustomWorld) {
  expect(this.body.id).toBeDefined();
  expect(this.body.title).toBe(this.produtoEnviado!.title);
});

Then('o título do produto deve ser {string}', async function (this: CustomWorld, titulo: string) {
  expect(this.body.title).toBe(titulo);
});

Then('o produto deve estar marcado como deletado', async function (this: CustomWorld) {
  expect(this.body.isDeleted).toBe(true);
  expect(this.body.deletedOn).toBeTruthy();
});
