import { useRef, useState } from 'react'
import { Aviso } from '@/shared/components'
import { FiltroProdutos, ListaProdutos } from '../components'
import DestaqueCatalogo from '../components/DestaqueCatalogo'
import CategoriasCatalogo from '../components/CategoriasCatalogo'
import ProdutoDetalhes from '../components/ProdutoDetalhes'
import { useCategorias } from '../hooks/useCategorias'
import { useProdutos } from '../hooks/useProdutos'
import { excluirProduto } from '../services/produtosService'
import { filtrosIniciais, precoAtual } from '../utils/opcoesCatalogo'

function normalizarBusca(texto) {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR')
}

export default function CatalogoPage({ aviso, onAviso, filtros, onFiltros, onNovo, onEditar }) {
  const { categoriaId, busca, ordem, ofertas } = filtros
  const [excluindoId, setExcluindoId] = useState(null)
  const [avisoExclusao, setAvisoExclusao] = useState(null)
  const [detalhes, setDetalhes] = useState(null)
  const campoBusca = useRef(null)
  const vitrine = useRef(null)
  const categorias = useCategorias()
  const { produtos, carregando, erro, recarregar, prepararBusca, removerDaLista } = useProdutos(categoriaId)
  const termo = normalizarBusca(busca.trim())
  const correspondencias = produtos.filter((produto) =>
    (!ofertas || produto.emPromocao) && normalizarBusca(produto.nome).includes(termo),
  )
  const visiveis = ordem === 'catalogo' ? correspondencias : correspondencias.sort(
    (a, b) => ordem === 'menor-preco' ? precoAtual(a) - precoAtual(b) : precoAtual(b) - precoAtual(a),
  )
  const temFiltro = Boolean(categoriaId || busca || ofertas || ordem !== 'catalogo')

  function alterarFiltro(campo, valor) {
    onFiltros((atual) => ({ ...atual, [campo]: valor }))
  }

  function mudarCategoria(id) {
    if (id === categoriaId) return
    prepararBusca()
    alterarFiltro('categoriaId', id)
  }

  function irParaProdutos() {
    vitrine.current?.focus({ preventScroll: true })
    vitrine.current?.scrollIntoView({ block: 'start' })
  }

  function abrirCategoria(id) {
    mudarCategoria(id)
    irParaProdutos()
  }

  function explorarCategoria(nome) {
    const categoria = categorias.categorias.find((item) => item.nome === nome)
    const id = categoria ? String(categoria.id) : ''
    if (id !== categoriaId) prepararBusca()
    onFiltros({ ...filtrosIniciais, categoriaId: id })
    irParaProdutos()
  }

  function abrirOfertas() {
    if (categoriaId) prepararBusca()
    onFiltros({ ...filtrosIniciais, ofertas: true })
    irParaProdutos()
  }

  function limparFiltros() {
    if (categoriaId) prepararBusca()
    onFiltros(filtrosIniciais)
    campoBusca.current?.focus()
  }

  function tentarNovamente() {
    if (categorias.erro) categorias.recarregar()
    if (erro) recarregar()
  }

  async function excluir(produto) {
    if (excluindoId !== null || !window.confirm('Excluir “' + produto.nome + '” do catálogo?')) return
    setExcluindoId(produto.id)
    onAviso(null)
    setAvisoExclusao(null)
    try {
      await excluirProduto(produto.id)
      removerDaLista(produto.id)
      setAvisoExclusao({ tipo: 'sucesso', texto: '“' + produto.nome + '” foi excluído.' })
    } catch (falha) {
      if (falha.status === 404) {
        removerDaLista(produto.id)
        setAvisoExclusao({ tipo: 'info', texto: '“' + produto.nome + '” já havia sido excluído.' })
      } else {
        setAvisoExclusao({ tipo: 'erro', texto: falha.message })
      }
    } finally {
      setExcluindoId(null)
    }
  }

  return (
    <>
      {aviso && <div className="aviso-catalogo"><Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso></div>}
      <DestaqueCatalogo onNovo={onNovo} onOfertas={abrirOfertas} onExplorarCategoria={explorarCategoria}
        ocupado={excluindoId !== null} />
      <CategoriasCatalogo categorias={categorias.categorias} categoriaId={categoriaId}
        onSelecionar={abrirCategoria} ocupado={excluindoId !== null} />
      <section id="produtos" className="vitrine" ref={vitrine} tabIndex={-1} aria-labelledby="titulo-produtos">
        <div className="vitrine-barra">
          <div className="lista-titulo">
            <h2 id="titulo-produtos">Vitrine de produtos</h2>
            <div className="lista-resumo">
              {!carregando && !erro && <span role="status">{visiveis.length} {visiveis.length === 1 ? 'produto' : 'produtos'}</span>}
              {temFiltro && <button className="limpar-filtros" type="button" onClick={limparFiltros}
                disabled={excluindoId !== null}>Limpar filtros</button>}
            </div>
          </div>
          <FiltroProdutos filtros={filtros} categorias={categorias.categorias} campoBusca={campoBusca}
            onCategoria={mudarCategoria} onFiltro={alterarFiltro}
            desativarCategoria={categorias.carregando || !!categorias.erro || excluindoId !== null} />
        </div>
        {avisoExclusao && <Aviso tipo={avisoExclusao.tipo}>{avisoExclusao.texto}</Aviso>}
        {categorias.erro && !erro && <Aviso tipo="erro">
          Categorias indisponíveis. {categorias.erro.message}
          <button className="botao botao--claro" type="button" onClick={tentarNovamente}>Tentar novamente</button>
        </Aviso>}
        {carregando && <Aviso>Carregando produtos…</Aviso>}
        {erro && <Aviso tipo="erro">
          Erro: {erro.message}
          <button className="botao botao--claro" type="button" onClick={tentarNovamente}>Tentar novamente</button>
        </Aviso>}
        {!carregando && !erro && (visiveis.length
          ? <ListaProdutos produtos={visiveis} excluindoId={excluindoId}
              onEditar={onEditar} onExcluir={excluir} onDetalhes={setDetalhes} />
          : <Aviso>Nenhum produto encontrado.</Aviso>)}
      </section>
      {detalhes && <ProdutoDetalhes produto={detalhes} onFechar={() => setDetalhes(null)} />}
      <footer className="vitrine-rodape">
        <p>
          {import.meta.env.MODE === 'pages' && 'Vitrine pública do projeto acadêmico. '}
          As fotos do catálogo são ilustrativas.
        </p>
        <a href="#conteudo">Voltar ao topo <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  )
}
