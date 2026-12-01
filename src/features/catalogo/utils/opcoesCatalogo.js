export const filtrosIniciais = {
  categoriaId: '',
  busca: '',
  ordem: 'catalogo',
  ofertas: false,
}

export function precoAtual(produto) {
  return produto.emPromocao ? produto.precoPromocional : produto.preco
}
