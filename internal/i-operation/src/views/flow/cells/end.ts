import { NODE_TYPE_END } from '../constant'
import icon from '../assets/end-icon.svg'
const config: LiteFlowNode = {
  label: '结束',
  type: NODE_TYPE_END,
  icon,
  //icon:'image#/image/flow/end-icon.svg',
  node: {
    primer: 'circle',
  },
}

export default config
