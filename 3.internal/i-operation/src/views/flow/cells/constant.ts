/** 常量 */
export const NODE_WIDTH = 140 // 节点宽度
export const NODE_HEIGHT = 64 // 节点高度
export const MIN_ZOOM = 0.1
export const MAX_ZOOM = 3.0
export const ZOOM_STEP = 0.1

// 布局相关常量
export const RANK_SEP = 20
export const NODE_SEP = 20

export const NODE_TYPE_START = 'LITEFLOW_START'
export const NODE_TYPE_END = 'LITEFLOW_END'
export const NODE_TYPE_INTERMEDIATE_END = 'LITEFLOW_INTERMEDIATE_END'

export const LITEFLOW_EDGE = 'LITEFLOW_EDGE'
export const LITEFLOW_ANCHOR = 'LITEFLOW_ANCHOR'
export const LITEFLOW_ROUTER = 'LITEFLOW_ROUTER'

export const LINE_COLOR = '#c1c1c1'

// #region 初始化图形
export const ports = {
  groups: {
    top: {
      position: 'top',
      attrs: {
        circle: {
          r: 5,
          magnet: true,
          stroke: '#5F95FF',
          strokeWidth: 1,
          fill: '#fff',
          style: {
            visibility: 'hidden',
          },
        },
      },
    },
    right: {
      position: 'right',
      attrs: {
        circle: {
          r: 5,
          magnet: true,
          stroke: '#5F95FF',
          strokeWidth: 1,
          fill: '#fff',
          style: {
            visibility: 'hidden',
          },
        },
      },
    },
    bottom: {
      position: 'bottom',
      attrs: {
        circle: {
          r: 5,
          magnet: true,
          stroke: '#5F95FF',
          strokeWidth: 1,
          fill: '#fff',
          style: {
            visibility: 'hidden',
          },
        },
      },
    },
    left: {
      position: 'left',
      attrs: {
        circle: {
          r: 5,
          magnet: true,
          stroke: '#5F95FF',
          strokeWidth: 1,
          fill: '#fff',
          style: {
            visibility: 'hidden',
          },
        },
      },
    },
  },
  items: [
    {
      group: 'top',
    },
    {
      group: 'right',
    },
    {
      group: 'bottom',
    },
    {
      group: 'left',
    },
  ],
}
