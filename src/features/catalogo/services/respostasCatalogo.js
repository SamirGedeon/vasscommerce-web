export function categoriaValida(dados) {
  return Number.isSafeInteger(dados?.id)
    && dados.id > 0
    && typeof dados.nome === 'string'
}

export function produtoValido(dados) {
  return Number.isSafeInteger(dados?.id)
    && dados.id > 0
    && typeof dados.nome === 'string'
    && (dados.descricao == null || typeof dados.descricao === 'string')
    && Number.isFinite(dados.preco)
    && (dados.precoPromocional == null || Number.isFinite(dados.precoPromocional))
    && typeof dados.emPromocao === 'boolean'
    && (!dados.emPromocao || Number.isFinite(dados.precoPromocional))
    && Number.isSafeInteger(dados.estoque)
    && typeof dados.disponivel === 'boolean'
    && categoriaValida(dados.categoria)
}

export function categoriasValidas(dados) {
  return Array.isArray(dados) && dados.every(categoriaValida)
}

export function produtosValidos(dados) {
  return Array.isArray(dados) && dados.every(produtoValido)
}
