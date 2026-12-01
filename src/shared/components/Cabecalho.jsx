export default function Cabecalho({ onInicio, ocupado, mostrarMenu }) {
  const classes = ['cabecalho']
  if (import.meta.env.MODE === 'pages') classes.push('cabecalho--publico')
  if (mostrarMenu) classes.push('cabecalho--vitrine')

  return (
    <header className={classes.join(' ')}>
      <div className="container cabecalho-conteudo">
        <button className="marca" type="button" onClick={onInicio} disabled={ocupado}>
          <img src={import.meta.env.BASE_URL + 'vasscommerce-logo-clara.svg'} alt="VassCommerce" width="349" height="64" />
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
