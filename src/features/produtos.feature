# language: pt
Funcionalidade: Produtos
  Como consumidor da API DummyJSON
  Quero gerenciar produtos
  Para garantir que o endpoint /products funciona conforme esperado

  @smoke
  Cenário: Listar produtos
    Quando eu listo os produtos
    Então o status da resposta deve ser 200
    E a resposta deve respeitar o contrato de lista de produtos

  Cenário: Listar produtos com paginação
    Quando eu listo os produtos com limite 5 e skip 10
    Então o status da resposta deve ser 200
    E a resposta deve conter 5 produtos

  @smoke
  Cenário: Buscar produto por id
    Quando eu busco o produto com id 1
    Então o status da resposta deve ser 200
    E o produto retornado deve ter o id 1
    E o produto deve respeitar o contrato

  Cenário: Buscar produto inexistente
    Quando eu busco o produto com id 99999
    Então o status da resposta deve ser 404
    E a mensagem de erro deve conter "not found"

  Esquema do Cenário: Pesquisar produtos por termo
    Quando eu pesquiso produtos pelo termo "<termo>"
    Então o status da resposta deve ser 200
    E a resposta deve conter pelo menos 1 produto

    Exemplos:
      | termo  |
      | phone  |
      | laptop |

  Cenário: Criar produto
    Quando eu crio um produto com dados válidos
    Então o status da resposta deve ser 201
    E o produto criado deve ter o título enviado

  Cenário: Atualizar produto
    Quando eu atualizo o título do produto 1 para "Título Atualizado"
    Então o status da resposta deve ser 200
    E o título do produto deve ser "Título Atualizado"

  Cenário: Deletar produto
    Quando eu deleto o produto 1
    Então o status da resposta deve ser 200
    E o produto deve estar marcado como deletado
