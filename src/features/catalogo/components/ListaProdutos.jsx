import ProdutoCard from './ProdutoCard'
import { useRevelarAoRolar } from '../hooks/useRevelarAoRolar'

export default function ListaProdutos({ produtos, excluindoId, onEditar, onExcluir, onDetalhes }) {
  const lista = useRevelarAoRolar(produtos)

  return (
    <ul ref={lista} className="produtos" aria-label="Produtos">
      {produtos.map((produto) => (
        <li key={produto.id} data-entrada>
          <ProdutoCard produto={produto} excluindoId={excluindoId}
            onEditar={onEditar} onExcluir={onExcluir} onDetalhes={onDetalhes} />
        </li>
      ))}
    </ul>
  )
}
