import { useEffect, useRef, useState } from 'react'
import { CatalogoPage, ProdutoFormPage, filtrosIniciais } from '@/features/catalogo'
import { Cabecalho } from '@/shared/components'

export default function App() {
  const [tela, setTela] = useState('catalogo')
  const [produtoId, setProdutoId] = useState(null)
  const [aviso, setAviso] = useState(null)
  const [filtros, setFiltros] = useState(filtrosIniciais)
  const [ocupado, setOcupado] = useState(false)
  const main = useRef(null)
  const telaAnterior = useRef(tela)

  useEffect(() => {
    if (telaAnterior.current === tela) return
    telaAnterior.current = tela
    main.current?.querySelector('h1')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [tela])

  function abrirFormulario(id = null) {
    setProdutoId(id)
    setAviso(null)
    setTela('formulario')
  }

  function voltarAoCatalogo(novoAviso = null) {
    setAviso(novoAviso)
    setTela('catalogo')
  }

  function aoSalvar(produto) {
    if (produtoId === null) setFiltros(filtrosIniciais)
    voltarAoCatalogo({ tipo: 'sucesso', texto: '“' + produto.nome + '” foi salvo.' })
  }

  function irAoInicio() {
    const cancelar = main.current?.querySelector('button[data-cancelar]')
    if (cancelar) cancelar.click()
    else {
      voltarAoCatalogo()
      if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  return (
    <>
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <Cabecalho onInicio={irAoInicio} ocupado={ocupado} mostrarMenu={tela === 'catalogo'} />
      <main id="conteudo" className={tela === 'catalogo' ? 'container vitrine-pagina' : 'container formulario-pagina'}
        ref={main} tabIndex={-1}>
        {tela === 'catalogo'
          ? <CatalogoPage aviso={aviso} onAviso={setAviso} filtros={filtros} onFiltros={setFiltros}
              onNovo={import.meta.env.MODE === 'pages' ? undefined : () => abrirFormulario()}
              onEditar={import.meta.env.MODE === 'pages' ? undefined : abrirFormulario} />
          : <ProdutoFormPage key={produtoId ?? 'novo'} produtoId={produtoId} onSalvo={aoSalvar}
              onCancelar={() => voltarAoCatalogo()} onVoltar={irAoInicio} ocupado={ocupado} onOcupado={setOcupado} />}
      </main>
    </>
  )
}
