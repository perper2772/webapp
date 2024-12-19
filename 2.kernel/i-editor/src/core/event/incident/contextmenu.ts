import { CanvasEvent } from '../CanvasEvent'
export function contextmenu(evt: MouseEvent, host: CanvasEvent) {
  console.log(evt, host, '鼠标右键')
}
