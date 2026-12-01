import foto from '@/assets/catalogo/setup.webp'

export default function DestaqueCatalogo({ onNovo, ocupado }) {
  return (
    <section className="destaque" aria-labelledby="titulo-vitrine">
      <img className="destaque-foto" src={foto} alt="" width="1440" height="720" fetchPriority="high" />
      <div className="destaque-conteudo">
        <h1 id="titulo-vitrine" tabIndex={-1}>Seu setup,<br />peça por peça.</h1>
        <p>Monitores, áudio e acessórios para o seu espaço.</p>
        <div className="destaque-acoes">
          <a className="botao botao--explorar" href="#produtos">Explorar produtos <span aria-hidden="true">↘</span></a>
          {onNovo && <button className="botao botao--contorno" type="button" onClick={onNovo} disabled={ocupado}>
            <span aria-hidden="true">+</span> Novo produto
          </button>}
        </div>
      </div>
    </section>
  )
}
