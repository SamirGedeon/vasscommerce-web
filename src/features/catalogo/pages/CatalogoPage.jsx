import { useRef, useState } from 'react'
import { Aviso } from '@/shared/components'
import { FiltroProdutos, ListaProdutos } from '../components'
import DestaqueCatalogo from '../components/DestaqueCatalogo'
import { useCategorias } from '../hooks/useCategorias'
import { useProdutos } from '../hooks/useProdutos'
import { excluirProduto } from '../services/produtosService'

function normalizarBusca(texto) {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR')
}

export default function CatalogoPage({ aviso, onAviso, filtros, onFiltros, onNovo, onEditar }) {
  const { categoriaId, busca } = filtros
  const [excluindoId, setExcluindoId] = useState(null)
  const [avisoExclusao, setAvisoExclusao] = useState(null)
  const campoBusca = useRef(null)
  const categorias = useCategorias()
  const { produtos, carregando, erro, recarregar, prepararBusca, removerDaLista } = useProdutos(categoriaId)
  const termo = normalizarBusca(busca.trim())
  const visiveis = produtos.filter((produto) => normalizarBusca(produto.nome).includes(termo))

  function mudarCategoria(id) {
    if (id === categoriaId) return
    prepararBusca()
    onFiltros((atual) => ({ ...atual, categoriaId: id }))
  }

  function limparFiltros() {
    if (categoriaId) prepararBusca()
    onFiltros({ categoriaId: '', busca: '' })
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
      <DestaqueCatalogo onNovo={onNovo} ocupado={excluindoId !== null} />
      <section id="produtos" className="vitrine" aria-labelledby="titulo-produtos">
        <div className="vitrine-barra">
          <div className="lista-titulo">
            <h2 id="titulo-produtos">Vitrine de produtos</h2>
            <div className="lista-resumo">
              {!carregando && !erro && <span role="status">{visiveis.length} {visiveis.length === 1 ? 'produto' : 'produtos'}</span>}
              {(categoriaId || busca) && <button className="limpar-filtros" type="button" onClick={limparFiltros}
                disabled={excluindoId !== null}>Limpar filtros</button>}
            </div>
          </div>
          <FiltroProdutos categoriaId={categoriaId} categorias={categorias.categorias} busca={busca} campoBusca={campoBusca}
            onCategoria={mudarCategoria} onBusca={(texto) => onFiltros((atual) => ({ ...atual, busca: texto }))}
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
          ? <ListaProdutos produtos={visiveis} excluindoId={excluindoId} onEditar={onEditar} onExcluir={excluir} />
          : <Aviso>Nenhum produto encontrado.</Aviso>)}
      </section>
      <footer className="vitrine-rodape">
        {import.meta.env.MODE === 'pages' && 'Vitrine pública do projeto acadêmico. '}
        As fotos do catálogo são ilustrativas.
      </footer>
    </>
  )
}
