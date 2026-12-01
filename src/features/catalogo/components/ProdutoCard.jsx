import embalagem from '@/assets/catalogo/embalagem.webp'
import { brl } from '@/shared/utils/formatarMoeda'
import { fotoProduto } from '../utils/fotoProduto'

export default function ProdutoCard({ produto, excluindoId, onEditar, onExcluir }) {
  const { nome, descricao, categoria, preco, precoPromocional, emPromocao, disponivel, estoque } = produto
  const foto = fotoProduto(nome)

  return (
    <article className="produto">
      <div className="produto-foto">
        <img src={foto ?? embalagem} alt="" width="480" height="400" loading="lazy" decoding="async" />
        {emPromocao && <span className="selo selo--oferta">Em promoção</span>}
        {!foto && <span className="selo selo--sem-foto">Sem foto</span>}
      </div>
      <div className="produto-conteudo">
        <span className="categoria">{categoria.nome}</span>
        <h3>{nome}</h3>
        {descricao && <p className="descricao">{descricao}</p>}
        <div className="produto-valores">
          <div className="precos">
            {emPromocao && <del aria-label={'Preço original: ' + brl(preco)}>{brl(preco)}</del>}
            <strong>{brl(emPromocao ? precoPromocional : preco)}</strong>
          </div>
          <span className={'estoque' + (disponivel ? '' : ' estoque--zero')}>
            {disponivel ? estoque + (estoque === 1 ? ' unidade' : ' unidades') : 'Esgotado'}
          </span>
        </div>
        {onEditar && <div className="produto-acoes">
          <button className="botao botao--claro" type="button" disabled={excluindoId !== null}
            aria-label={'Editar ' + nome} onClick={() => onEditar(produto.id)}>Editar</button>
          <button className="botao botao--perigo" type="button" disabled={excluindoId !== null}
            aria-label={excluindoId === produto.id ? 'Excluindo ' + nome : 'Excluir ' + nome}
            onClick={() => onExcluir(produto)}>{excluindoId === produto.id ? 'Excluindo…' : 'Excluir'}</button>
        </div>}
      </div>
    </article>
  )
}
