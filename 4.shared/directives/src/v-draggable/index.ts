import { Directive,DirectiveBinding } from 'vue';
interface HTMLDOM extends HTMLElement {
  __selectAll__?: Function;
}
export interface KeyValue<T = any> {
    [key: string]: T;
  }
const draggable: Directive = {
    mounted(el, binding, vnode) {
        const dragDom = el;
        const sty = dragDom.style||window.getComputedStyle(dragDom, null); //dragDom.currentStyle ;//IE
        let triggerAry:any=[];
        if(binding.value && binding.value.trigger) {
          triggerAry=dragDom.querySelectorAll(binding.value.trigger);
        }else{
          triggerAry.push(el);
        }
        for (var i = 0; i < triggerAry.length; i++) {
          MakeDragable(triggerAry[i])
        }
        const getMaxZIndex=function(){
          let arr = [...document.all].map(e => + window.getComputedStyle(e).zIndex || 0);
          return arr.length ? Math.max(...arr) + 1 : 0
        }
        function MakeDragable(trigger:any){
              trigger.style.cursor = 'move';
              trigger.onmousedown = function runs(e:any) {
                dragDom.style.zIndex = getMaxZIndex(); //当前拖拽的在最前面显示
                var e = e || window.event;
                var pointerId = e.pointerId;
                if (typeof trigger.setPointerCapture != 'undefined') {
                        //SetCapture捕捉鼠标到指定的元素
                        //dragAry.setCapture();
                        trigger.setPointerCapture(pointerId)
                }
                //移动容器
                const container=dragDom.parentElement||document.documentElement;
                const disX = e.clientX; //鼠标点击时的坐标
                const disY = e.clientY; //鼠标点击时的坐标
                const dleft = dragDom.offsetLeft; //窗口初始位置
                const dtop = dragDom.offsetTop;
                const containerWidth = container.clientWidth; //页面的宽
                const oWidth = dragDom.offsetWidth; //窗口的宽
                const maxX = containerWidth - oWidth; // x轴能移动的最大距离
                const containerHeight = container.clientHeight; //页面的高
                const oHeight = dragDom.offsetHeight; //窗口的高度
                const maxY = containerHeight - oHeight; //y轴能移动的最大距离

                let styL:number, styT:number;
                //移动统一px数字计算
                if(sty.left.includes('%')) {
                    styL = +containerWidth * (+sty.left.replace(/\%/g, '') / 100);
                    styT = +containerHeight * (+sty.top.replace(/\%/g, '') / 100);
                }else {
                    styL = +sty.left.replace(/\px/g, '');
                    styT = +sty.top.replace(/\px/g, '');
                };
                //MakeAuxLine(CtlEl, true)
                document.onmousemove = function (e) {
                        if (e.preventDefault) {
                            e.preventDefault();
                        }
                        const x = e.clientX;
                        const y = e.clientY;
                        let left = x - disX + dleft; //移动后的新位置
                        let top = y - disY + dtop; //移动后的新位置
                        if (left < 0) left = 0;
                        if (left > maxX) left = maxX;
                        if (top < 0) top = 0;
                        if (top > maxY) top = maxY;
                        //px换算%
                        if(sty.left.includes('%')) {
                          left=(left / containerWidth) * 100 + '%';
                        }else{
                          left = `${left}px`;
                        }
                        if(sty.top.includes('%')) {
                          top=(top / containerHeight) * 100 + '%';
                        }else{
                          top = `${top}px`;
                        }

                        dragDom.style.left = left;
                        dragDom.style.top = top;
                        if(binding.value && binding.value.move) binding.value.move({x:dragDom.style.left,y:dragDom.style.top})
                  };
                  document.onmouseup = function (e) { //当鼠标弹起来的时候不再移动
                      console.log({x:dragDom.style.left,y:dragDom.style.top})
                      if(binding.value && binding.value.moved) binding.value.moved({x:dragDom.style.left,y:dragDom.style.top})
                        this.onmousemove = null;
                        this.onmouseup = null; //预防鼠标弹起来后还会循环（即预防鼠标放上去的时候还会移动）
                        if (typeof trigger.releasePointerCapture != 'undefined') {
                          trigger.releasePointerCapture(pointerId);
                        }
                        //MakeAuxLine(CtlEl, false)
                  };
          }
        }

    },
    unmounted(el) {

    }
}
export default draggable
