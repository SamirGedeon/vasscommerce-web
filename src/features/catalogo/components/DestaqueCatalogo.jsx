import foto from '@/assets/catalogo/campanha.webp'

export default function DestaqueCatalogo({ onNovo, onOfertas, ocupado }) {
  return (
    <section className="destaque" aria-labelledby="titulo-vitrine">
      <img className="destaque-foto" src={foto} alt="" width="1440" height="720" fetchPriority="high" />
      <div className="destaque-conteudo">
        <h1 id="titulo-vitrine" tabIndex={-1}>O próximo upgrade do seu setup.</h1>
        <p>Áudio, monitores e periféricos para trabalhar, jogar e criar.</p>
        <div className="destaque-acoes">
          <a className="botao botao--explorar" href="#produtos">Explorar produtos <span aria-hidden="true">↘</span></a>
          <button className="botao botao--contorno" type="button" onClick={onOfertas} disabled={ocupado}>Ver ofertas</button>
          {onNovo && <button className="botao botao--contorno" type="button" onClick={onNovo} disabled={ocupado}>
            <span aria-hidden="true">+</span> Novo produto
          </button>}
        </div>
      </div>
    </section>
  )
}
