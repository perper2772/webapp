import { ConditionTypeEnum, ports } from '../constant'
import icon from '../assets/or-icon.svg'

const config: LiteFlowNode = {
  label: '或(Or)',
  type: ConditionTypeEnum.OR,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: ConditionTypeEnum.OR,
    ports: ports,
    data: {},
  },
}

export default config
