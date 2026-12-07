export interface ProdutoInput {
  title: string;
  description: string;
  price: number;
  category: string;
}

export function criarProdutoValido(overrides: Partial<ProdutoInput> = {}): ProdutoInput {
  return {
    title: `Produto Teste ${Date.now()}`,
    description: 'Produto criado pela automação de testes',
    price: 99.9,
    category: 'beauty',
    ...overrides,
  };
}
