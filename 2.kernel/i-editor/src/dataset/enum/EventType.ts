/*
 * @Author: actor
 * @Date: 2025-04-09 15:40:45
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-25 15:02:25
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\enum\EventType.ts
 * @Description:
 */
import { textAlign } from './ElementType'

//  鼠标按的哪个键
export enum MouseEventButton {
  LEFT = 0,
  CENTER = 1,
  RIGHT = 2,
}

export enum EventType {
  CLICK = 'click',
  DB_CLICK = 'dblclick',
  INPUT = 'input',
  MOUSE_DOWN = 'mousedown',
  MOUSE_UP = 'mouseup',
  MOUSE_MOVE = 'mousemove',
  CONTEXTMENU = 'contextmenu',
  MOUSE_ENTER = 'mouseenter',
  MOUSE_OUT = 'mouseleave',
  BACK_SPACE = 'Backspace',
  DELETE = 'Delete',
  ENTER = 'Enter',
  ARROW_LEFT = 'ArrowLeft',
  ARROW_RIGHT = 'ArrowRight',
  ARROW_UP = 'ArrowUp',
  ARROW_DOWN = 'ArrowDown',
  TAB = 'Tab',
  ESCAPE = 'Escape',
  INSERT_ELMENT = 'insertElment',
}

export enum ActionType {
  EDIT = 'edit',
}

export enum EditType {
  UNDO = 'undo', // 撤销
  REDO = 'redo', // 重做
  FONT = 'font', // 字体
  FONT_SIZE = 'font_size', // 字体大小
  FONT_SIZE_ADD = 'font_size_add', // 字体增大一号
  FONT_SIZE_SUBTRACT = 'font_size_subtract', // 字体减小一号
  FONT_COLOR = 'font_color', // 字体颜色
  FONT_BACKGROUND_COLOR = 'font_bg_color', // 字体背景颜色
  LINE_SPACE = 'lineSpace', // 行间距
  BOLD = 'bold', // 斜体
  ITALIC = 'italic', // 加粗
  UNDER_LINE = 'underLine', // 下划线
  LINE_THROUTH = 'lineThrough', // 删除线
  SUB = 'sub', // 下标
  SUPER = 'super', // 上标
  LEFT = textAlign.LEFT, // 左对齐
  RIGHT = textAlign.RIGHT, // 右对齐
  CENTER = textAlign.CENTER, // 居中对齐
  END = textAlign.END, // 两端对齐
  SPACE_AROUND = textAlign.SPACE_AROUND, // 分散对齐
  CLEAR_STYLE = 'clear_style', // 清空格式
  CLEAR_ALL = 'clear_all', // 清空
  COPY = 'copy', // 复制
  PASTE = 'paste', // 粘贴
  SHEAR = 'shear', // 剪切
  SELECT_ALL = 'selectAll', // 全选
}
