import { NodeTypeEnum, ports } from '../constant'
import icon from '../assets/virtual-icon.svg'

const config: LiteFlowNode = {
  label: '节点',
  type: NodeTypeEnum.VIRTUAL,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: NodeTypeEnum.VIRTUAL,
    ports: ports,
    data: {},
  },
}

export default config
