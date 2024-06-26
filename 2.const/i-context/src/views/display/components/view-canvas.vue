<template>
    <div ref="canvas" class="v-canvas v-layout">
        <template v-if="!state.data.length">
                <div  class="empty-info">
                    布局面板
                </div>
        </template>
        <template v-else>
            <template v-if="props.activePanel==null || props.activePanel==undefined">
                <view-panel v-for="(item, index) in state.data" 
                    :key="item.i" 
                    :index="index" 
                    :data="item"
                    :z-index="props.zIndex"
                    :render-type="props.renderType"
                    :class="classObj"
                    :style="item.style">
                        <view-adaptor  :data="item" :z-index="props.zIndex" :render-type="props.renderType">
                        </view-adaptor>
                </view-panel>
            </template>
            <template v-else>
                <!-- 适配 tabs -->
                <view-panel v-for="(item, index) in state.data"  v-show="item.i === props.activePanel"
                    :key="item.i" 
                    :index="index" 
                    :data="item"
                    :z-index="props.zIndex"
                    :render-type="props.renderType"
                    :class="classObj"
                    :style="item.style">
                        <view-adaptor  :data="item" :z-index="props.zIndex" :render-type="props.renderType">
                        </view-adaptor>
                </view-panel>
            </template>
        
        </template>
    </div>
</template>

<script setup>
import {
    ref, toRefs,computed,  reactive, nextTick,onMounted,onBeforeUnmount,watch
} from 'vue'
import elementResizeDetectorMaker from 'element-resize-detector'
import { getPanel,getPixelPosition,move,resize} from '../scripts/view-utils.js'
import ViewPanel from './view-panel.vue';
import ViewAdaptor from './view-adaptor.vue';

import {useTheme,useEventBus} from "@e-hci/shared--hooks";
const {theme} =useTheme();
const {$EventBus}=useEventBus()
const canvas = ref(null)
let erd = null;
let resizeObserver = null;
const props = defineProps({
    modelValue: {
        type: Array,
        default: function(){
            return [];
        }
    },
    activePanel:{
        type: [String,null,undefined],
        default: function(){
            return null;
        }
    },
    zIndex:{
        type: [String,Number],
        default: function(){
            return '';
        }
    },
    renderType:{
        type: [String],
        default: function(){
            return '';
        }
    },
})
const state = reactive({
    data:props.modelValue,
    rect:{
        x:0,
        y:0,
        w:0,
        h:0,
    }
})

watch(
    () => props.modelValue,
    (newVal, oldVal) => {
        state.data = newVal
    }, { deep: true }
)
//多个panel添加边框
const classObj = computed(() => {
    return {
      'view-panel-border': (props.renderType=='V' && state.data.length>1),
    }
  })

const emit = defineEmits(['update:modelValue']);

 const dragEventHandler = function({eventType, i, x, y}) {
    const panel=getPanel(state.data,i)
    if(panel){
        //返回计算后的数据
        emit("update:modelValue",move(state.rect,state.data, panel, x, y));
    }
};
const resizeEventHandler = function({eventType, i, w, h}) {
    const panel=getPanel(state.data,i)
    if(panel){
        //返回计算后的数据
        emit("update:modelValue",resize(state.rect,state.data, panel, w, h));
    }
 };

const setRect=function(){
    state.rect=getPixelPosition(canvas.value);
}
defineExpose({
    state,canvas
})

onMounted(() => {
    $EventBus.on('resizeEvent', resizeEventHandler)
    $EventBus.on('dragEvent', dragEventHandler)
    nextTick(function () {
        if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(entries => {
                entries.forEach(entry => {
                    setRect();
                });
            });
            resizeObserver.observe(canvas.value);
        }else{
            
            erd = elementResizeDetectorMaker({
                strategy: "scroll",
                callOnAdd: false,
            });
            erd.listenTo(canvas.value, function (el) {
                //const { offsetWidth, offsetHeight } = el;
                setRect();
            });
        }
        setRect();
    }); 
});
onBeforeUnmount(() => {
    //取消订阅
    $EventBus.off('resizeEvent', resizeEventHandler)
    $EventBus.off('dragEvent', dragEventHandler)
    if (erd) {
        erd.uninstall(canvas.value);
    }
    if (resizeObserver) {
        resizeObserver.disconnect();
    }
  })
</script>
<style  lang="scss" scoped>
@import '../styles/view-utils.scss'; 
@import '../styles/view-layout.scss'; 
.v-canvas {
    width: 100%;
    height: 100%;
}

</style>
