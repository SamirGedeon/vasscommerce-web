import { useState } from 'react'
import setup from '@/assets/catalogo/campanha.webp'
import monitores from '@/assets/catalogo/gamer-monitores.webp'
import audio from '@/assets/catalogo/gamer-audio.webp'

const destaques = [
  {
    nome: 'Setup',
    titulo: 'O próximo upgrade do seu setup.',
    descricao: 'Áudio, monitores e periféricos para trabalhar, jogar e criar.',
    imagem: setup,
    posicao: 'direita',
  },
  {
    nome: 'Monitores',
    titulo: 'Veja o jogo em outra dimensão.',
    descricao: 'Compare monitores para jogar, trabalhar e aproveitar cada detalhe.',
    imagem: monitores,
    acao: 'Ver monitores',
  },
  {
    nome: 'Áudio',
    titulo: 'Mergulhe no som.',
    descricao: 'Explore headsets e caixas de som para o seu espaço.',
    imagem: audio,
    acao: 'Ver produtos de áudio',
  },
]

export default function DestaqueCatalogo({ onNovo, onOfertas, onExplorarCategoria, ocupado }) {
  const [indice, setIndice] = useState(0)
  const destaque = destaques[indice]

  return (
    <section className="destaque" aria-labelledby="titulo-vitrine">
      <div className="destaque-conteudo">
        <div aria-live="polite">
          <h1 id="titulo-vitrine" tabIndex={-1}>{destaque.titulo}</h1>
          <p>{destaque.descricao}</p>
        </div>
        <div className="destaque-acoes">
          {destaque.acao
            ? <button className="botao botao--explorar" type="button" disabled={ocupado}
                onClick={() => onExplorarCategoria(destaque.nome)}>{destaque.acao} <span aria-hidden="true">↘</span></button>
            : <a className="botao botao--explorar" href="#produtos">Explorar produtos <span aria-hidden="true">↘</span></a>}
          <button className="botao botao--contorno" type="button" onClick={onOfertas} disabled={ocupado}>Ver ofertas</button>
          {onNovo && <button className="botao botao--contorno" type="button" onClick={onNovo} disabled={ocupado}>
            <span aria-hidden="true">+</span> Novo produto
          </button>}
        </div>
        <div className="destaque-controles" role="group" aria-label="Destaques da vitrine">
          {destaques.map(({ nome }, posicao) => (
            <button key={nome} type="button" aria-label={'Destaque: ' + nome}
              aria-pressed={indice === posicao} onClick={() => setIndice(posicao)}>{nome}</button>
          ))}
        </div>
      </div>
      <div className="destaque-visual">
        <img key={destaque.imagem} className={'destaque-foto' + (destaque.posicao ? ' destaque-foto--direita' : '')}
          src={destaque.imagem} alt="" width={indice === 0 ? 1440 : 960} height="720"
          fetchPriority={indice === 0 ? 'high' : 'auto'} />
      </div>
    </section>
  )
}
