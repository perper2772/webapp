<template>
    <div ref="adaptor" class="v-adaptor">
        <template v-if="state.data.layout=='singlepanel'">
            <view-render  v-model="state.data" :render-type="props.renderType"></view-render>
        </template>
        <template v-if="state.data.layout=='drawpanel'">
            <view-canvas v-model="state.data.children" :z-index="props.zIndex" :render-type="props.renderType"></view-canvas>
        </template>
       <template v-if="state.data.layout=='tabpanel'">
            <view-tabs v-model="state.data.children" :z-index="props.zIndex" :render-type="props.renderType"
                            :active-color="theme.color"
                            width="100%" 
                            height="100%" 
                            font-size="12px"
            >
            </view-tabs> 
        </template>
        <template v-if="state.data.layout=='gridpanel'">
            <view-grid v-model="state.data.children" :z-index="props.zIndex" :render-type="props.renderType">
            </view-grid> 
        </template>
    </div>
</template>

<script setup>
import {
    ref, toRefs, reactive, nextTick,
    onMounted,
    watch
} from 'vue'

import ViewCanvas from './view-canvas.vue';
import ViewRender from './view-render.vue';
import ViewTabs from './view-tabs.vue';
import ViewGrid from './view-grid.vue';
import {useTheme} from "@e-hci/shared--hooks";
const {theme} =useTheme();
const adaptor = ref(null)
const props = defineProps({
    data: {
        type: Object,
        default: function(){
            return {};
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
    data:props.data,
})

watch(
    () => props.data,
    (newVal, oldVal) => {
        state.data = newVal
    }, { deep: true }
)
const Initializer = function () {
    nextTick(() => {
       
    })
}
onMounted(() => {
    Initializer();
});

</script>
<style  lang="scss" scoped>
.v-adaptor {
    position: relative;
    width: 100%;
    height: 100%;
}
</style>
