import { NodeTypeEnum, ports } from '../constant'
import icon from '../assets/switch-icon.svg'

const config: LiteFlowNode = {
  label: '选择(Switch)',
  type: NodeTypeEnum.SWITCH,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: NodeTypeEnum.SWITCH,
    ports: ports,
    data: {},
  },
}

export default config
