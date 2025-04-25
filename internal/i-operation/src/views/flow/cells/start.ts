import { NODE_TYPE_START, ports } from '../constant'
import icon from '../assets/start-icon.svg'

const config: LiteFlowNode = {
  label: '开始',
  type: NODE_TYPE_START,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: NODE_TYPE_START,
    ports: ports,
    data: {},
  },
}

export default config
