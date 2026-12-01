import { useEffect, useRef, useState } from 'react'
import { Aviso, Campo } from '@/shared/components'
import { paraDto, validar } from '../utils/produtoFormulario'

export default function ProdutoForm({ categorias, valoresIniciais, onEnviar, onCancelar, onOcupado }) {
  const [form, setForm] = useState(valoresIniciais)
  const [erros, setErros] = useState({})
  const [mensagem, setMensagem] = useState('')
  const [salvando, setSalvando] = useState(false)
  const formulario = useRef(null)
  const erroEnvio = useRef(null)
  const enviando = useRef(false)
  const alterado = Object.keys(form).some((campo) => form[campo] !== valoresIniciais[campo])

  useEffect(() => {
    if (!alterado) return
    function avisarSaida(evento) {
      evento.preventDefault()
      evento.returnValue = true
    }
    window.addEventListener('beforeunload', avisarSaida)
    return () => window.removeEventListener('beforeunload', avisarSaida)
  }, [alterado])

  function mudar(evento) {
    const { name, value } = evento.target
    setForm((atual) => ({ ...atual, [name]: value }))
    setErros((atuais) => ({ ...atuais, [name]: undefined }))
    setMensagem('')
  }

  function focarErro(campos) {
    const campo = Object.keys(form).find((nome) => campos[nome])
    requestAnimationFrame(() => {
      if (campo) formulario.current?.elements.namedItem(campo)?.focus()
      else erroEnvio.current?.focus()
    })
  }

  async function enviar(evento) {
    evento.preventDefault()
    if (enviando.current) return
    const locais = validar(form)
    setErros(locais)
    setMensagem('')
    if (Object.keys(locais).length) {
      focarErro(locais)
      return
    }
    enviando.current = true
    setSalvando(true)
    onOcupado(true)
    try {
      await onEnviar(paraDto(form))
    } catch (erro) {
      const campos = erro.fields ?? {}
      setErros(campos)
      setMensagem(erro.message)
      focarErro(campos)
    } finally {
      enviando.current = false
      setSalvando(false)
      onOcupado(false)
    }
  }

  function atributos(campo) {
    return {
      id: campo,
      name: campo,
      value: form[campo],
      onChange: mudar,
      'aria-invalid': erros[campo] ? true : undefined,
      'aria-describedby': erros[campo] ? campo + '-erro' : undefined,
    }
  }

  function cancelar() {
    if (!alterado || window.confirm('Descartar as alterações do formulário?')) onCancelar()
  }

  return (
    <form ref={formulario} className="formulario" onSubmit={enviar} noValidate autoComplete="off" aria-busy={salvando}>
      {mensagem && <div ref={erroEnvio} tabIndex={-1} className="formulario-aviso">
        <Aviso tipo="erro">{mensagem}{Object.keys(erros).some((campo) => erros[campo]) && ' Confira os campos destacados.'}</Aviso>
      </div>}
      <fieldset disabled={salvando}>
        <legend className="so-leitura">Dados do produto</legend>
        <div className="campos">
          <div className="campo-largo">
            <Campo id="nome" rotulo="Nome" erro={erros.nome}>
              <input {...atributos('nome')} required placeholder="Ex.: Hub USB-C…" />
            </Campo>
          </div>
          <div className="campo-largo">
            <Campo id="descricao" rotulo="Descrição (opcional)" erro={erros.descricao}>
              <textarea {...atributos('descricao')} rows={3} />
            </Campo>
          </div>
          <Campo id="preco" rotulo="Preço (R$)" erro={erros.preco}>
            <input {...atributos('preco')} inputMode="decimal" required />
          </Campo>
          <Campo id="precoPromocional" rotulo="Preço promocional (opcional, R$)" erro={erros.precoPromocional}>
            <input {...atributos('precoPromocional')} inputMode="decimal" />
          </Campo>
          <Campo id="estoque" rotulo="Estoque" erro={erros.estoque}>
            <input {...atributos('estoque')} type="number" inputMode="numeric" step="1" required />
          </Campo>
          <Campo id="categoriaId" rotulo="Categoria" erro={erros.categoriaId}>
            <select {...atributos('categoriaId')} required>
              <option value="">Selecione uma categoria</option>
              {categorias.map(({ id, nome }) => <option key={id} value={id}>{nome}</option>)}
            </select>
          </Campo>
        </div>
      </fieldset>
      <div className="formulario-acoes">
        <button className="botao botao--claro" type="button" onClick={cancelar} data-cancelar disabled={salvando}>Cancelar</button>
        <button className="botao" type="submit" disabled={salvando}>{salvando ? 'Salvando…' : 'Salvar'}</button>
      </div>
    </form>
  )
}
