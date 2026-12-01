export default function Campo({ id, rotulo, erro, children }) {
  return (
    <div className="controle">
      <label htmlFor={id}>{rotulo}</label>
      {children}
      {erro && <p id={id + '-erro'} className="campo-erro">{erro}</p>}
    </div>
  )
}
