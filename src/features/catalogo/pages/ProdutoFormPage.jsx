import setup from '@/assets/catalogo/arcade-setup.webp'
import { Aviso } from '@/shared/components'
import { ProdutoForm } from '../components'
import { useCategorias } from '../hooks/useCategorias'
import { useProduto } from '../hooks/useProduto'
import { atualizarProduto, criarProduto } from '../services/produtosService'
import { fotoProduto } from '../utils/fotoProduto'
import { formularioVazio, paraFormulario } from '../utils/produtoFormulario'

export default function ProdutoFormPage({ produtoId, onSalvo, onCancelar, onVoltar, onOcupado, ocupado }) {
  const categorias = useCategorias()
  const produto = useProduto(produtoId)
  const edicao = produtoId !== null
  const carregando = categorias.carregando || produto.carregando
  const erro = produto.erro || categorias.erro
  const pronto = !carregando && !erro && categorias.categorias.length > 0
  const foto = produto.produto ? fotoProduto(produto.produto.nome) : null

  async function salvar(dto) {
    const salvo = edicao ? await atualizarProduto(produtoId, dto) : await criarProduto(dto)
    onSalvo(salvo)
  }

  function tentarNovamente() {
    if (produto.erro) produto.recarregar()
    if (categorias.erro) categorias.recarregar()
  }

  return (
    <section className="pagina-form">
      <button type="button" className="voltar-form" onClick={onVoltar} disabled={ocupado}>
        <span aria-hidden="true">←</span> Voltar à vitrine
      </button>
      <div className="titulo-pagina">
        <h1 tabIndex={-1}>{edicao ? 'Editar produto' : 'Novo produto'}</h1>
        <p>{edicao ? 'Atualize os dados do item no catálogo.' : 'Preencha os dados para adicionar um item ao catálogo.'}</p>
      </div>
      <div className="formulario-layout">
        <div>
          {carregando && !erro && <Aviso>{edicao ? 'Carregando produto e categorias…' : 'Carregando categorias…'}</Aviso>}
          {erro && <Aviso tipo="erro">
            {erro.message}
            {produto.erro?.status !== 404 && (
              <button className="botao botao--claro" type="button" onClick={tentarNovamente}>Tentar novamente</button>
            )}
          </Aviso>}
          {!carregando && !erro && !pronto && <Aviso>Nenhuma categoria disponível para o formulário.</Aviso>}
          {pronto && <ProdutoForm categorias={categorias.categorias}
            valoresIniciais={edicao ? paraFormulario(produto.produto) : formularioVazio}
            onEnviar={salvar} onCancelar={onCancelar} onOcupado={onOcupado} />}
        </div>
        <aside className="formulario-guia" aria-labelledby="guia-vitrine">
          <img className={foto ? 'formulario-guia-produto' : undefined}
            src={foto ?? setup} alt="" width={foto ? 480 : 960} height={foto ? 400 : 1200} />
          <div className="formulario-guia-texto">
            <h2 id="guia-vitrine">Na vitrine</h2>
            <p>Uma promoção abaixo do preço original destaca o desconto. Com estoque zero, o produto aparece como esgotado.</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
