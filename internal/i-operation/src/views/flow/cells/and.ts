import { ConditionTypeEnum, ports } from '../constant'
import icon from '../assets/and-icon.svg'
const config: LiteFlowNode = {
  label: '与(And)',
  type: ConditionTypeEnum.AND,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: ConditionTypeEnum.AND,
    ports: ports,
    data: {},
  },
}

export default config
