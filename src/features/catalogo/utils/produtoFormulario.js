export const formularioVazio = {
  nome: '',
  descricao: '',
  preco: '',
  precoPromocional: '',
  estoque: '',
  categoriaId: '',
}

function numeroDecimal(valor) {
  return Number(valor.trim().replace(',', '.'))
}

function temFormatoDecimal(valor) {
  return /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(valor.trim())
    && Number.isFinite(numeroDecimal(valor))
}

export function paraDto(form) {
  return {
    nome: form.nome.trim(),
    descricao: form.descricao.trim() || null,
    preco: numeroDecimal(form.preco),
    precoPromocional: form.precoPromocional.trim() ? numeroDecimal(form.precoPromocional) : null,
    estoque: Number(form.estoque),
    categoriaId: Number(form.categoriaId),
  }
}

export function validar(form) {
  const erros = {}
  if (!form.nome.trim()) erros.nome = 'Informe o nome.'
  if (!form.preco.trim()) erros.preco = 'Informe o preço.'
  else if (!temFormatoDecimal(form.preco)) erros.preco = 'Use um valor como 129,90 ou 129.90.'
  if (form.precoPromocional.trim() && !temFormatoDecimal(form.precoPromocional)) {
    erros.precoPromocional = 'Use um valor como 99,90 ou 99.90.'
  }
  if (form.estoque === '') erros.estoque = 'Informe o estoque.'
  else if (!Number.isSafeInteger(Number(form.estoque))) erros.estoque = 'Informe um número inteiro de unidades.'
  if (!form.categoriaId) erros.categoriaId = 'Escolha uma categoria.'
  return erros
}

export function paraFormulario(produto) {
  return {
    nome: produto.nome,
    descricao: produto.descricao ?? '',
    preco: String(produto.preco),
    precoPromocional: String(produto.precoPromocional ?? ''),
    estoque: String(produto.estoque),
    categoriaId: String(produto.categoria.id),
  }
}
