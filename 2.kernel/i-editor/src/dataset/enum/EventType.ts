/*
 * @Author: actor
 * @Date: 2025-04-09 15:40:45
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-16 16:55:22
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\enum\EventType.ts
 * @Description:
 */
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
