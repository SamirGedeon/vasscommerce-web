import { useEffect, useState } from 'react'
import { listarCategorias } from '../services/categoriasService'

export function useCategorias() {
  const [estado, setEstado] = useState({ categorias: [], carregando: true, erro: null })

  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    listarCategorias(controller.signal)
      .then((categorias) => {
        if (!controller.signal.aborted) setEstado({ categorias, carregando: false, erro: null })
      })
      .catch((erro) => {
        if (!controller.signal.aborted) setEstado({ categorias: [], carregando: false, erro })
      })

    return () => controller.abort()
  }, [tentativa])

  function recarregar() {
    setEstado({ categorias: [], carregando: true, erro: null })
    setTentativa((atual) => atual + 1)
  }

  return { ...estado, recarregar }
}
