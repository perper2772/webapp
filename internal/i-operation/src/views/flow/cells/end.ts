import { NODE_TYPE_END, ports } from '../constant'
import icon from '../assets/end-icon.svg'
const config: LiteFlowNode = {
  label: '结束',
  type: NODE_TYPE_END,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: NODE_TYPE_END,
    ports: ports,
    data: {},
  },
}

export default config
