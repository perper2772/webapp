import { NodeTypeEnum, ports } from '../constant'
import icon from '../assets/while-icon.svg'

const config: LiteFlowNode = {
  label: 'While循环',
  type: NodeTypeEnum.WHILE,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: NodeTypeEnum.WHILE,
    ports: ports,
    data: {},
  },
}

export default config
