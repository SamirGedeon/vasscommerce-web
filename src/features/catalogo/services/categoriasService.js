import { request } from '@/shared/api/http'
import { categoriaValida, categoriasValidas } from './respostasCatalogo'
import catalogoPublico from './catalogoPublico.json'

export function listarCategorias(signal) {
  if (import.meta.env.MODE === 'pages') return Promise.resolve(catalogoPublico.categorias)
  return request('/categorias', { signal, validarResposta: categoriasValidas })
}

export function buscarCategoria(id, signal) {
  return request('/categorias/' + id, { signal, validarResposta: categoriaValida })
}

export function criarCategoria(body) {
  return request('/categorias', { method: 'POST', body, validarResposta: categoriaValida })
}

export function atualizarCategoria(id, body) {
  return request('/categorias/' + id, { method: 'PUT', body, validarResposta: categoriaValida })
}

export function excluirCategoria(id) {
  return request('/categorias/' + id, { method: 'DELETE' })
}
