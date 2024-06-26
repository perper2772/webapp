import { Directive,DirectiveBinding } from 'vue';
interface HTMLDOM extends HTMLElement {
  __selectAll__?: Function;
}
export interface KeyValue<T = any> {
    [key: string]: T;
  }
const resizable: Directive = {
    mounted(el, binding, vnode) {
        const resizDom = el;
        const sty = resizDom.style||window.getComputedStyle(resizDom, null); //dragDom.currentStyle ;//IE
    
        let startX:number, startY:number, startWidth:number, startHeight:number;
        function getMaxZIndex(){
            let arr = [...document.all].map(e => + window.getComputedStyle(e).zIndex || 0);
            return arr.length ? Math.max(...arr) + 1 : 0
        }
        const zIndex= getMaxZIndex()
        
        //鼠标移入时在右下角生成一个拖动图标
        const dragSelect: HTMLElement = document.createElement('div');
        const base64Image='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/PjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+PHN2ZyB0PSIxNjM5MDI5MzY1MjY1IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjQ5NjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjxkZWZzPjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+PC9zdHlsZT48L2RlZnM+PHBhdGggZD0iTTkzOC42NjY2NjcgOTM4LjY2NjY2NyA4NTMuMzMzMzMzIDkzOC42NjY2NjcgODUzLjMzMzMzMyA4NTMuMzMzMzMzIDkzOC42NjY2NjcgODUzLjMzMzMzMyA5MzguNjY2NjY3IDkzOC42NjY2NjdNOTM4LjY2NjY2NyA3NjggODUzLjMzMzMzMyA3NjggODUzLjMzMzMzMyA2ODIuNjY2NjY3IDkzOC42NjY2NjcgNjgyLjY2NjY2NyA5MzguNjY2NjY3IDc2OE03NjggOTM4LjY2NjY2NyA2ODIuNjY2NjY3IDkzOC42NjY2NjcgNjgyLjY2NjY2NyA4NTMuMzMzMzMzIDc2OCA4NTMuMzMzMzMzIDc2OCA5MzguNjY2NjY3TTc2OCA3NjggNjgyLjY2NjY2NyA3NjggNjgyLjY2NjY2NyA2ODIuNjY2NjY3IDc2OCA2ODIuNjY2NjY3IDc2OCA3NjhNNTk3LjMzMzMzMyA5MzguNjY2NjY3IDUxMiA5MzguNjY2NjY3IDUxMiA4NTMuMzMzMzMzIDU5Ny4zMzMzMzMgODUzLjMzMzMzMyA1OTcuMzMzMzMzIDkzOC42NjY2NjdNOTM4LjY2NjY2NyA1OTcuMzMzMzMzIDg1My4zMzMzMzMgNTk3LjMzMzMzMyA4NTMuMzMzMzMzIDUxMiA5MzguNjY2NjY3IDUxMiA5MzguNjY2NjY3IDU5Ny4zMzMzMzNaIiBwLWlkPSI0OTYzIiBmaWxsPSIjNDA5RUZGIj48L3BhdGg+PC9zdmc+';
        const styles: Record<string, string | number> = {
                'position': 'absolute',
                'width': '10px',
                'height': '10px',
                'bottom': '0',
                'right': '0',
                'backgroundImage': `url('${base64Image}')`,
                'backgroundPositionX': '0%',
                'backgroundPositionY': '0%',
                'backgroundRepeat': 'repeat',
                'backgroundOrigin': 'padding-box',
                'backgroundPosition': '100% 100%',
                'padding': '0 0px 0px 0',
                'cursor': 'se-resize',
                'color': 'aqua',
                'zIndex':zIndex
        };
        let dragStyle:any = dragSelect.style;
        // 使用Object.keys和forEach来遍历styles对象
        Object.keys(styles).forEach((prop:string) => {
            dragStyle[prop] = styles[prop];
        });

        function mouseOver(e: any){
            el.appendChild(dragSelect);
            dragSelect.addEventListener('mousedown', mouseDown);
        }
        function mouseLeave(e: any){
            el.removeChild(dragSelect)
        }

        function mouseDown(e: any) {
            startX = e.clientX;
            startY = e.clientY;
            startWidth = resizDom.offsetWidth;
            startHeight = resizDom.offsetHeight;
            document.addEventListener('mousemove', mouseMove);
            document.addEventListener('mouseup', mouseUp);
        }
    
        function mouseMove(e: any) {
            //移动容器
            const container=resizDom.parentElement||document.documentElement;
            const containerWidth = container.clientWidth; //页面的宽
            const containerHeight = container.clientHeight; //页面的高
            let width:any=startWidth + (e.clientX - startX);
            let height:any=startHeight + (e.clientY - startY);
            //px换算%
            if(sty.width.includes('%')) {
                width=(width / containerWidth) * 100 + '%';
            }else{
                width = `${width}px`;
            }
            if(sty.height.includes('%')) {
                height=(height / containerHeight) * 100 + '%';
            }else{
                height = `${height}px`;
            }
            el.style.width = width;
            el.style.height = height;
            if(binding.value && binding.value.resize) binding.value.resize({ w: el.style.width, h: el.style.height });
        }
        function mouseUp() {
            console.log({ w: el.style.width, h: el.style.height })
            if(binding.value && binding.value.resized) binding.value.resized({ w: el.style.width, h: el.style.height });
            document.removeEventListener('mousemove', mouseMove);
            document.removeEventListener('mouseup', mouseUp);
        }
        el.addEventListener('mouseover', mouseOver);
        el.addEventListener('mouseleave', mouseLeave);
    },
    unmounted(el) {

    }
}
export default resizable
