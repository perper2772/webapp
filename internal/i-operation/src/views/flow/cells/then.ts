import { ConditionTypeEnum, ports } from '../constant'
import icon from '../assets/then-icon.svg'

const config: LiteFlowNode = {
  label: '串行(Then)',
  type: ConditionTypeEnum.THEN,
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: ConditionTypeEnum.THEN,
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
