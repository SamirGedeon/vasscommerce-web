import { request } from '@/shared/api/http'
import { produtoValido, produtosValidos } from './respostasCatalogo'
import catalogoPublico from './catalogoPublico.json'

export function listarProdutos(categoriaId, signal) {
  if (import.meta.env.MODE === 'pages') {
    return Promise.resolve(categoriaId
      ? catalogoPublico.produtos.filter((produto) => String(produto.categoria.id) === categoriaId)
      : catalogoPublico.produtos)
  }
  const filtro = categoriaId ? '?' + new URLSearchParams({ categoriaId }) : ''
  return request('/produtos' + filtro, { signal, validarResposta: produtosValidos })
}

export function buscarProduto(id, signal) {
  return request('/produtos/' + id, { signal, validarResposta: produtoValido })
}

export function criarProduto(body) {
  return request('/produtos', { method: 'POST', body, validarResposta: produtoValido })
}

export function atualizarProduto(id, body) {
  return request('/produtos/' + id, { method: 'PUT', body, validarResposta: produtoValido })
}

export function excluirProduto(id) {
  return request('/produtos/' + id, { method: 'DELETE' })
}
