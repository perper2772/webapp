import { NodeTypeEnum, ports } from '../constant'
import icon from '../assets/iterator-icon.svg'

const config: LiteFlowNode = {
  label: 'Iterator循环',
  type: NodeTypeEnum.ITERATOR,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: NodeTypeEnum.ITERATOR,
    ports: ports,
    data: {},
  },
}

export default config
