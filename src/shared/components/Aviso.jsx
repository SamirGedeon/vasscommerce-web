export default function Aviso({ tipo = 'info', children }) {
  return <div className={'aviso aviso--' + tipo} role={tipo === 'erro' ? 'alert' : 'status'}>{children}</div>
}
