import { useEffect, useState } from 'react'
import { buscarProduto } from '../services/produtosService'

export function useProduto(id) {
  const [estado, setEstado] = useState({ produto: null, carregando: id !== null, erro: null })
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    if (id === null) return
    const controller = new AbortController()

    buscarProduto(id, controller.signal)
      .then((produto) => {
        if (!controller.signal.aborted) setEstado({ produto, carregando: false, erro: null })
      })
      .catch((erro) => {
        if (!controller.signal.aborted) setEstado({ produto: null, carregando: false, erro })
      })

    return () => controller.abort()
  }, [id, tentativa])

  function recarregar() {
    setEstado({ produto: null, carregando: true, erro: null })
    setTentativa((atual) => atual + 1)
  }

  return { ...estado, recarregar }
}
