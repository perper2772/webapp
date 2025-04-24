import { ConditionTypeEnum,ports} from '../constant';
import icon from '../assets/catch-icon.svg';
const config: LiteFlowNode = {
  label: '捕获异常(Catch)',
  type: ConditionTypeEnum.CATCH,
  icon:icon,
  option:{
      disabled: false,
      resizable:false,
  },
  node: {
      shape:ConditionTypeEnum.CATCH,
      ports: ports,
      data:{},
  },
};

export default config;
