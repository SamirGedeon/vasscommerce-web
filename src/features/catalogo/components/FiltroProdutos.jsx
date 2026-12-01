export default function FiltroProdutos({
  categoriaId, categorias, busca, campoBusca, onCategoria, onBusca, desativarCategoria,
}) {
  return (
    <section className="filtros" aria-label="Filtros da vitrine">
      <label className="controle">
        <span>Buscar por nome</span>
        <span className="entrada-busca">
          <i className="lupa" aria-hidden="true" />
          <input ref={campoBusca} type="search" name="busca" placeholder="Ex.: teclado, mouse, monitor…" autoComplete="off"
            value={busca} onChange={(evento) => onBusca(evento.target.value)} />
        </span>
      </label>
      <label className="controle">
        <span>Categoria</span>
        <select name="filtroCategoria" value={categoriaId} disabled={desativarCategoria}
          onChange={(evento) => onCategoria(evento.target.value)}>
          <option value="">Todas as categorias</option>
          {categoriaId && !categorias.some(({ id }) => String(id) === categoriaId) && (
            <option value={categoriaId} disabled>Categoria selecionada</option>
          )}
          {categorias.map(({ id, nome }) => <option key={id} value={id}>{nome}</option>)}
        </select>
      </label>
    </section>
  )
}
