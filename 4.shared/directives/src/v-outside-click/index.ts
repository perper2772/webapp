import { Directive,DirectiveBinding } from 'vue';
interface HTMLDOM extends HTMLElement {
  __selectAll__?: Function;
}
export interface KeyValue<T = any> {
    [key: string]: T;
  }
const outsideClick: Directive = {
    mounted(el, binding, vnode) {
        el.outsideClickEvent = function (event:any) {
            // 检查点击事件的目标是否在 el 内部
            if (!(el === event.target || el.contains(event.target))) {
              // 如果不在，调用绑定的方法
              if(binding.value) binding.value(event);
            }
          };
          document.addEventListener('click', el.outsideClickEvent);

    },
    unmounted(el) {
        // 移除事件监听器
        document.removeEventListener('click', el.outsideClickEvent);
    }
}
export default outsideClick
