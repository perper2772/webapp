import { ConditionTypeEnum } from '../constant'
import icon from '../assets/catch-icon.svg'
const config: LiteFlowNode = {
  label: '捕获异常(Catch)',
  type: ConditionTypeEnum.CATCH,
  icon,
  //icon:'image#/image/flow/catch-icon.svg',
}

export default config
