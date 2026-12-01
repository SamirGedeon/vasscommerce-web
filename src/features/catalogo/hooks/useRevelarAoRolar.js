import { useEffect, useRef } from 'react'

export function useRevelarAoRolar(itens) {
  const lista = useRef(null)

  useEffect(() => {
    if (!lista.current || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue
        entrada.target.dataset.revelado = 'true'
        observador.unobserve(entrada.target)
      }
    }, { threshold: .12 })

    for (const item of lista.current.querySelectorAll(':scope > [data-entrada]:not([data-revelado])')) {
      observador.observe(item)
    }

    return () => observador.disconnect()
  }, [itens])

  return lista
}
