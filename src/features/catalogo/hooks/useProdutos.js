import { useEffect, useState } from 'react'
import { listarProdutos } from '../services/produtosService'

export function useProdutos(categoriaId) {
  const [estado, setEstado] = useState({ produtos: [], carregando: true, erro: null })
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    listarProdutos(categoriaId, controller.signal)
      .then((produtos) => {
        if (!controller.signal.aborted) setEstado({ produtos, carregando: false, erro: null })
      })
      .catch((erro) => {
        if (!controller.signal.aborted) setEstado({ produtos: [], carregando: false, erro })
      })

    return () => controller.abort()
  }, [categoriaId, tentativa])

  function prepararBusca() {
    setEstado({ produtos: [], carregando: true, erro: null })
  }

  function recarregar() {
    prepararBusca()
    setTentativa((anterior) => anterior + 1)
  }

  function removerDaLista(id) {
    setEstado((atual) => ({
      ...atual,
      produtos: atual.produtos.filter((produto) => produto.id !== id),
    }))
  }

  return { ...estado, prepararBusca, recarregar, removerDaLista }
}
