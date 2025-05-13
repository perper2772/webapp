import { ConditionTypeEnum, ports } from '../constant'
import icon from '../assets/when-icon.svg'

const config: LiteFlowNode = {
  label: '并行(When)',
  type: ConditionTypeEnum.WHEN,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: ConditionTypeEnum.WHEN,
    ports: ports,
    data: {
      parent: true,
      children: [],
    },
  },
}

export default config
