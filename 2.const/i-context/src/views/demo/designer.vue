<template>
    <div class="content flex-column" style="width:100%;height:100%;">
        <adaptor v-model="state.data" render-type="D" z-index="9">
        </adaptor>
    </div>
</template>
    
<script setup>
import {
    inject, ref, toRefs, reactive, getCurrentInstance, computed, defineComponent, nextTick, watch,
    onBeforeMount,// 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate,// 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount,// 在组件卸载之前执行的函数
    onUnmounted
} from 'vue'

import {func} from "@e-hci/shared--utils"
import { useRouter, useRoute } from 'vue-router'
import {VIcon} from '@e-hci/shared--modules'
import adaptor from './adaptor.vue'

import useTheme from "@e-hci/shared--hooks/src/use-theme";
const {theme} =useTheme();
const router = useRouter()
const route = useRoute()
const state = reactive({
    data:[
        /*{
            id: "v_1",
            type: "item",// gird item  
            valid:'Y',
            coord:{ x: 0,y:0,w:50,h:50 },
            style:{zIndex:9},
			module:{
                type:'url',// component url
				path:"https://hao.360.com",
			},
            data: []
        },*/
        {
            id: "v_1",
            component: "drawpanel",// drawpanel tabpanel singlepanel
            valid:'Y',
            coord:{ x: 0,y:0,w:80,h:100 },
            style:{},
			module:{},
            data: [
                {
                    id: "v_2_1",
                    component: "singlepanel",// drawpanel tabpanel singlepanel
                    valid:'Y',
                    coord:{ x: 0,y:0,w:40,h:20 },
                    style:{},
                    module:{},
                    data: []
                },
                {
                    id: "v_2_2",
                    component: "tabpanel",// drawpanel tabpanel singlepanel  
                    valid:'Y',
                    coord:{ x: 0,y:20,w:40,h:20 },
                    style:{},
                    module:{},
                    data: []
                }
            ]
        }
    ]
})

onMounted(() => {

});

</script>
    
<style rel="stylesheet/scss" lang="scss" scoped>

</style>
    