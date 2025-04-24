import {h ,ref} from 'vue';
import {Graph, Node} from '@antv/x6';
import '@antv/x6-vue-shape';
import {ConditionTypeEnum, NODE_HEIGHT, NODE_TYPE_INTERMEDIATE_END, NODE_WIDTH, NodeTypeEnum,} from '../constant';
import NodeView from '../components/node-view.vue';
import { register } from '@antv/x6-vue-shape';
/** AntV X6自定义节点 */
// 开始 & 结束
import {default as Start} from './start';
import {default as End} from './end';
// 顺序：串行、并行
import {default as Then} from './then';
import {default as When} from './when';
import {default as Common} from './common';
import {default as IntermediateEnd} from './intermediate-end';
// 分支：选择、条件
import {default as Switch} from './switch';
import {default as If} from './if';
// 循环：For、While
import {default as For} from './for';
import {default as While} from './while';
import {default as Iterator} from './iterator';
// 捕获异常：Catch
import {default as Catch} from './catch';
// 运算符：与或非
import {default as And} from './and';
import {default as Or} from './or';
import {default as Not} from './not';
// 子流程：Chain
import {default as Chain} from './chain';
// 其他辅助节点：虚节点
import {default as Virtual} from './virtual';

export {
  Start,
  End,
  Common,
  Then,
  When,
  IntermediateEnd,
  Switch,
  If,
  For,
  While,
  Iterator,
  Catch,
  And,
  Or,
  Not,
  Virtual,
  Chain,
};

export interface IGroupItem {
  key: string;
  name: string;
  cellTypes: LiteFlowNode[];
}

export const NODE_GROUP: IGroupItem = {
  key: 'node',
  name: '节点类',
  cellTypes: [{...Common}],
};

export const SEQUENCE_GROUP: IGroupItem = {
  key: 'sequence',
  name: '顺序类',
  cellTypes: [
    {...Then},
    {...When},
  ],
};

export const BRANCH_GROUP: IGroupItem = {
  key: 'branch',
  name: '分支类',
  cellTypes: [
    {...Switch},
    {...If},
  ],
};

export const CONTROL_GROUP: IGroupItem = {
  key: 'control',
  name: '循环类',
  cellTypes: [
    {...For},
    {...While},
    {...Iterator},
  ],
};

export const OTHER_GROUP: IGroupItem = {
  key: 'other',
  name: '其他类',
  cellTypes: [
    {...Catch},
    {...And},
    {...Or},
    {...Not},
    {...Chain},
  ],
};

export const registerNode = (graph:Graph) => {
  [
    Start,
    End,
    Then,
    When,
    Common,
    IntermediateEnd,
    If,
    Switch,
    For,
    While,
    Iterator,
    Catch,
    And,
    Or,
    Not,
    Virtual,
    Chain,
  ].forEach((cell: LiteFlowNode) => {
    // 注册AntV X6节点
    const {type, label, icon, node} = cell;
    register({
      //shape: cell.node.shape,
      inherit: 'vue-shape',
      width: NODE_WIDTH,
      height: NODE_HEIGHT,
      component:{
        render: function(){
          return h(NodeView, {data: cell})
       }
      },
      ...node,
    });

  });

  


}

export const getIconByType = (nodeType: ConditionTypeEnum | NodeTypeEnum) => {
  switch (nodeType) {
    case ConditionTypeEnum.THEN:
      return Then.icon;
    case ConditionTypeEnum.WHEN:
      return When.icon;
    case ConditionTypeEnum.SWITCH:
    case NodeTypeEnum.SWITCH:
      return Switch.icon;
    case ConditionTypeEnum.IF:
    case NodeTypeEnum.IF:
      return If.icon;
    case ConditionTypeEnum.FOR:
    case NodeTypeEnum.FOR:
      return For.icon;
    case ConditionTypeEnum.WHILE:
    case NodeTypeEnum.WHILE:
      return While.icon;
    case ConditionTypeEnum.ITERATOR:
    case NodeTypeEnum.ITERATOR:
      return Iterator.icon;
    case ConditionTypeEnum.CHAIN:
      return Chain.icon;
    case ConditionTypeEnum.CATCH:
      return Catch.icon;
    case ConditionTypeEnum.AND:
      return And.icon;
    case ConditionTypeEnum.OR:
      return Or.icon;
    case ConditionTypeEnum.NOT:
      return Not.icon;
    case NodeTypeEnum.COMMON:
    default:
      return Common.icon;
  }
};

export function getNodeShapeByType(nodeType: NodeTypeEnum) : string {
  switch(nodeType) {
    case NodeTypeEnum.BOOLEAN:
    case NodeTypeEnum.BOOLEAN_SCRIPT:
    case NodeTypeEnum.IF:
    case NodeTypeEnum.IF_SCRIPT:
      return NodeTypeEnum.IF;
    case NodeTypeEnum.SWITCH:
    case NodeTypeEnum.SWITCH_SCRIPT:
      return NodeTypeEnum.SWITCH;
    case NodeTypeEnum.FOR:
    case NodeTypeEnum.FOR_SCRIPT:
      return NodeTypeEnum.FOR;
    case NodeTypeEnum.WHILE:
    case NodeTypeEnum.WHILE_SCRIPT:
      return NodeTypeEnum.WHILE;
    case NodeTypeEnum.ITERATOR:
        return NodeTypeEnum.ITERATOR;
    case NodeTypeEnum.BREAK:
    case NodeTypeEnum.BREAK_SCRIPT:
      return NODE_TYPE_INTERMEDIATE_END;
    case NodeTypeEnum.VIRTUAL:
      return NodeTypeEnum.VIRTUAL;
    case NodeTypeEnum.COMMON:
    case NodeTypeEnum.FALLBACK:
    case NodeTypeEnum.SCRIPT:
    default:
      return NodeTypeEnum.COMMON;
  }
}
