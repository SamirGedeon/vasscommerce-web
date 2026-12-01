import ProdutoCard from './ProdutoCard'

export default function ListaProdutos({ produtos, excluindoId, onEditar, onExcluir, onDetalhes }) {
  return (
    <ul className="produtos" aria-label="Produtos">
      {produtos.map((produto) => (
        <li key={produto.id}>
          <ProdutoCard produto={produto} excluindoId={excluindoId}
            onEditar={onEditar} onExcluir={onExcluir} onDetalhes={onDetalhes} />
        </li>
      ))}
    </ul>
  )
}
