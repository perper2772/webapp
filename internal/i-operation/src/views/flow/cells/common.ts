import { NodeTypeEnum, ports } from '../constant'
import icon from '../assets/common-icon.svg'
const config: LiteFlowNode = {
  label: '节点',
  type: NodeTypeEnum.COMMON,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: NodeTypeEnum.COMMON,
    ports: {
      ...ports,
      items: [
        {
          group: 'top',
        },
        {
          group: 'bottom',
        },
      ],
    },
    data: {},
  },
}

export default config
