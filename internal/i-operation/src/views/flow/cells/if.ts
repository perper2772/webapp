import { NodeTypeEnum, ports } from '../constant'
import icon from '../assets/if-icon.svg'

const config: LiteFlowNode = {
  label: '条件(If)',
  type: NodeTypeEnum.IF,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: NodeTypeEnum.IF,
    ports: ports,
    data: {},
  },
}

export default config
