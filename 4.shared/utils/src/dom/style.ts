import type { CSSProperties } from 'vue';
import * as core  from '@vueuse/core';
import * as shared from '@vue/shared';
export declare const classNameToArray: (cls?: string) => string[];

const hasClass = (el: Element, cls: string) => {
  if (!el || !cls)
    return false;
  if (cls.includes(" "))
    throw new Error("className should not contain space.");
  return el.classList.contains(cls);
};
const addClass = (el: Element, cls: string) => {
  if (!el || !cls.trim())
    return;
  el.classList.add(...classNameToArray(cls));
};

const removeClass = (el: Element, cls: string) => {
  if (!el || !cls.trim())
    return;
  el.classList.remove(...classNameToArray(cls));
};
const getStyle = (element: HTMLElement, styleName:keyof CSSProperties) => {
  console.log(element.style);
  var _a;
  if (!core.isClient || !element || !styleName)
    return "";
  let key:string|any = shared.camelize(styleName);
  if (key === "float")
    key = "cssFloat";
  try {
    const style = element.style[key];
    
    if (style)
      return style;
    const computed = (_a = document.defaultView) == null ? void 0 : _a.getComputedStyle(element, "");
    return computed ? computed[key] : "";
  } catch (e) {
    return element.style[key];
  }
};
const setStyle = (element: HTMLElement, styleName:CSSProperties | keyof CSSProperties|string, value?: string | undefined) => {
  if (!element || !styleName)
        return;
  if (shared.isObject(styleName)) {
    Object.entries(styleName).forEach(([prop, value2]) => setStyle(element, prop, value2));
  } else {
    const key:string|any = shared.camelize(styleName);
        element.style[key] = value||"";
  }
};
const removeStyle = (element: HTMLElement, style:CSSProperties | keyof CSSProperties | any) => {
  if (!element || !style)
    return;
  if (shared.isObject(style)) {
    Object.entries(style).forEach((prop) => removeStyle(element, prop));
  } else {
    setStyle(element, style, "");
  }
};
const isStringNumber = (val:any) => {
    if (!shared.isString(val)) {
      return false;
    }
    return !Number.isNaN(Number(val));
  };
function addUnit(value?: string | number, defaultUnit?: string) {
  if (!value)
    return "";
  if (core.isNumber(value) || isStringNumber(value)) {
    return `${value}${defaultUnit}`;
  } else if (shared.isString(value)) {
    return value;
  }
}
function getMaxZIndex(){
  let arr = [...document.all].map(e => + window.getComputedStyle(e).zIndex || 0);
  return arr.length ? Math.max(...arr) + 1 : 0
}

export {hasClass,addClass,removeClass,getStyle,setStyle,addUnit,getMaxZIndex}