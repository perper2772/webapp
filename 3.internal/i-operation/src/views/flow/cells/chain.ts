import { ConditionTypeEnum,ports } from '../constant';
import icon from '../assets/chain-icon.svg';
const config: LiteFlowNode = {
  label: '子流程(Chain)',
  type: ConditionTypeEnum.CHAIN,
  icon:icon,
  option:{
        disabled: false,
        resizable:false,
    },
    node: {
        shape:ConditionTypeEnum.CHAIN,
        ports: ports,
        data:{},
    },
};

export default config;
