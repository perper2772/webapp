import { ConditionTypeEnum, ports } from '../constant'
import icon from '../assets/not-icon.svg'

const config: LiteFlowNode = {
  label: '非(Not)',
  type: ConditionTypeEnum.NOT,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: ConditionTypeEnum.NOT,
    ports: ports,
    data: {},
  },
}

export default config
