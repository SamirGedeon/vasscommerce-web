export default function FiltroProdutos({
  filtros, categorias, campoBusca, onCategoria, onFiltro, desativarCategoria,
}) {
  const { categoriaId, busca, ofertas, ordem } = filtros
  return (
    <section className="filtros" aria-label="Filtros da vitrine">
      <label className="controle">
        <span>Buscar por nome</span>
        <span className="entrada-busca">
          <i className="lupa" aria-hidden="true" />
          <input ref={campoBusca} type="search" name="busca" placeholder="Ex.: teclado, mouse, monitor…" autoComplete="off"
            value={busca} onChange={(evento) => onFiltro('busca', evento.target.value)} />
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
      <label className="controle">
        <span>Ordenar por</span>
        <select name="ordem" value={ordem} onChange={(evento) => onFiltro('ordem', evento.target.value)}>
          <option value="catalogo">Nome</option>
          <option value="menor-preco">Menor preço</option>
          <option value="maior-preco">Maior preço</option>
        </select>
      </label>
      <label className="modo-ofertas">
        <input type="checkbox" name="ofertas" checked={ofertas} onChange={(evento) => onFiltro('ofertas', evento.target.checked)} />
        <span>Só ofertas</span>
      </label>
    </section>
  )
}
