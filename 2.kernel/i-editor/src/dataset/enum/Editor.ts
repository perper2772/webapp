/*
 * @Author: actor
 * @Date: 2024-10-14 14:47:18
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-11 16:10:03
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\enum\Editor.ts
 * @Description: 枚举editor相关常量
 */

// editor相关模式
export enum EditorMode {
  DESIGN = 'design', // 设计模式（所有功能都可以使用）
  EDIT = 'edit', // 编辑模式（文档全部可编辑，操作、辅助元素均存在，一些工具功能禁止不能用）
  FORM = 'form', // 表单模式（仅控件内可编辑）
  CLEAN = 'clean', // 清洁模式（隐藏编辑器中的辅助元素, 分页符等等）
  READONLY = 'readonly', // 不带水印的只读模式（文档不可编辑）
  READONLY_WATERMARK = 'readonlyWatermark', // 带水印的只读模式（文档不可编辑）
  PRINT = 'print', // 打印模式（文档不可编辑、隐藏辅助元素、选区、未书写控件及边框）
}

// editor操作区域
export enum EditorZone {
  HEADER = 'header', // 页眉
  BODY = 'body', // 正文
  FOOTER = 'footer', // 页脚
}

// 纸张的方向
export enum PaperDirection {
  VERTICAL = 'vertical', // 纵向
  HORIZONTAL = 'horizontal', // 横向
}

// 纸张的最小边界值
export enum PaperMinMarin {
  MARGIN = 8, // 最小边界值8mm
}

export enum initializePage {
  initializePages = 10, // 常规懒加载页数
  editPages = 5, // 操作时更新页数
}

// 纸张模式
// export enum PageMode {
//   PAGING = 'paging', // 分页模式
//   CONTINUITY = 'continuity', // 连页模式
// }
