import { NodeTypeEnum, ports } from '../constant'
import icon from '../assets/for-icon.svg'

const config: LiteFlowNode = {
  label: 'For循环',
  type: NodeTypeEnum.FOR,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: NodeTypeEnum.FOR,
    ports: ports,
    data: {},
  },
}

export default config
