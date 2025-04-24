declare module '*.css';
declare module '*.less';
declare module '*.png';
declare module '*.svg';

declare interface LiteFlowNode {
  type: string;
  label: string;
  icon: string;
  option?: any;
  node?: any;
}

declare interface IMenuInfo {
  x: number;
  y: number;
  scene: string;
  visible: boolean;
}

declare type IContextPadScene = 'append' | 'prepend' | 'replace';
