export default function Cabecalho({ onInicio, ocupado }) {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <button className="marca" type="button" onClick={onInicio} disabled={ocupado}>
          <img src={import.meta.env.BASE_URL + 'vasscommerce-logo-clara.svg'} alt="VassCommerce" width="348" height="64" />
        </button>
        <span className="cabecalho-area">Catálogo de tecnologia</span>
      </div>
    </header>
  )
}
