export default function Cabecalho({ onInicio, ocupado, mostrarMenu }) {
  return (
    <header className={import.meta.env.MODE === 'pages' ? 'cabecalho cabecalho--publico' : 'cabecalho'}>
      <div className="container cabecalho-conteudo">
        <button className="marca" type="button" onClick={onInicio} disabled={ocupado}>
          <img src={import.meta.env.BASE_URL + 'vasscommerce-logo-clara.svg'} alt="VassCommerce" width="348" height="64" />
        </button>
        {mostrarMenu && (
          <nav className="cabecalho-nav" aria-label="Navegação da vitrine">
            <a href="#categorias">Categorias</a>
            <a href="#produtos">Produtos</a>
          </nav>
        )}
      </div>
    </header>
  )
}
