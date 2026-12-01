import audio from '@/assets/catalogo/headset.webp'
import cadeiras from '@/assets/catalogo/cadeira.webp'
import monitores from '@/assets/catalogo/monitor-27.webp'
import perifericos from '@/assets/catalogo/teclado.webp'
import embalagem from '@/assets/catalogo/embalagem.webp'
import hub from '@/assets/catalogo/hub.webp'
import { useRevelarAoRolar } from '../hooks/useRevelarAoRolar'

const fotos = new Map([
  ['Acessórios', hub], ['Áudio', audio], ['Cadeiras', cadeiras],
  ['Monitores', monitores], ['Periféricos', perifericos],
])

export default function CategoriasCatalogo({ categorias, categoriaId, onSelecionar, ocupado }) {
  const lista = useRevelarAoRolar(categorias)
  if (categorias.length === 0) return null

  return (
    <section id="categorias" className="categorias-catalogo" aria-labelledby="titulo-categorias">
      <h2 id="titulo-categorias">Explore por categoria</h2>
      <ul ref={lista}>
        {categorias.map(({ id, nome }) => (
          <li key={id} data-entrada>
            <button type="button" aria-pressed={String(id) === categoriaId} disabled={ocupado}
              onClick={() => onSelecionar(String(id))}>
              <img src={fotos.get(nome) ?? embalagem} alt="" width="480" height="400" decoding="async" />
              <span>{nome}</span><span className="categoria-seta" aria-hidden="true">↗</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
