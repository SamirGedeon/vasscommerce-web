import apoio from '@/assets/catalogo/apoio.webp'
import cadeira from '@/assets/catalogo/cadeira.webp'
import caixa from '@/assets/catalogo/caixa.webp'
import headset from '@/assets/catalogo/headset.webp'
import hub from '@/assets/catalogo/hub.webp'
import monitor24 from '@/assets/catalogo/monitor-24.webp'
import monitor27 from '@/assets/catalogo/monitor-27.webp'
import mouse from '@/assets/catalogo/mouse.webp'
import mousepad from '@/assets/catalogo/mousepad.webp'
import teclado from '@/assets/catalogo/teclado.webp'
import webcam from '@/assets/catalogo/webcam.webp'

// Os IDs da carga inicial seguem os mesmos produtos após uma edição.
const fotosIniciais = new Map([
  [1, teclado], [2, mouse], [3, mousepad], [4, webcam], [5, monitor24],
  [6, monitor27], [7, headset], [8, caixa], [9, cadeira], [10, apoio],
])

const fotos = new Map([
  ['apoio para os pés', apoio],
  ['cadeira ergonômica', cadeira],
  ['caixa de som bluetooth', caixa],
  ['headset com microfone', headset],
  ['monitor 24 full hd', monitor24],
  ['monitor 27 qhd', monitor27],
  ['mouse sem fio', mouse],
  ['mousepad grande', mousepad],
  ['teclado mecânico abnt2', teclado],
  ['webcam full hd', webcam],
])

export function fotoProduto({ id, nome }) {
  const nomeNormalizado = nome.trim().toLocaleLowerCase('pt-BR')
  if (/^hub usb-c(?:\s|$)/.test(nomeNormalizado)) return hub
  return fotos.get(nomeNormalizado) ?? fotosIniciais.get(id)
}
