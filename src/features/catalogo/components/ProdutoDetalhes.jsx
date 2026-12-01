import { useEffect, useRef } from 'react'
import { brl } from '@/shared/utils/formatarMoeda'
import { fotoProduto } from '../utils/fotoProduto'

export default function ProdutoDetalhes({ produto, onFechar }) {
  const dialogo = useRef(null)
  const { nome, descricao, categoria, preco, precoPromocional, emPromocao, disponivel, estoque } = produto
  const foto = fotoProduto(produto)

  useEffect(() => {
    if (!dialogo.current.open) dialogo.current.showModal()
  }, [])

  return (
    <dialog ref={dialogo} className="detalhes" aria-labelledby="titulo-detalhes" onClose={onFechar}
      onClick={(evento) => { if (evento.target === evento.currentTarget) dialogo.current.close() }}>
      <div className="detalhes-conteudo">
        {foto
          ? <img className="detalhes-foto" src={foto} alt="" width="480" height="400" />
          : <div className="detalhes-sem-foto">Sem foto disponível</div>}
        <div className="detalhes-texto">
          <button className="detalhes-fechar" type="button" aria-label="Fechar detalhes"
            onClick={() => dialogo.current.close()}><span aria-hidden="true">×</span></button>
          <p className="categoria">{categoria.nome}</p>
          <h2 id="titulo-detalhes">{nome}</h2>
          {descricao && <p className="detalhes-descricao">{descricao}</p>}
          <div className="precos">
            {emPromocao && <del aria-label={'Preço original: ' + brl(preco)}>{brl(preco)}</del>}
            <strong>{brl(emPromocao ? precoPromocional : preco)}</strong>
          </div>
          <p className={'estoque' + (disponivel ? '' : ' estoque--zero')}>
            {disponivel ? estoque + (estoque === 1 ? ' unidade disponível' : ' unidades disponíveis') : 'Esgotado'}
          </p>
        </div>
      </div>
    </dialog>
  )
}
