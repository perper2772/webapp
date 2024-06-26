<template>
    <div class="flex-column" style="height:100%;width:100%;">
        <el-scrollbar view-style="display:flex;flex-wrap: wrap;justify-content: flex-start;align-items: flex-start;">
        
            <Hydrograph 
                :label="state.cpu.name" 
                :value="state.cpu.value" 
                :font-size="18" 
                :font-color="'#4050FF'" 
                :border-color="'#4050FF'" 
                :outline="true"
                height="200px"
                width="200px"
                style="margin: 4px;"
            >
            <template #footer>
                <v-icon @click="showMore" value="el#Promotion" :size="'12px'" :color="theme.color" :style="{ 'margin-left': '4px','cursor':'pointer' }" />
            </template>
        </Hydrograph>
            <Hydrograph 
                :label="state.memory.name" 
                :value="state.memory.value" 
                :font-size="18" 
                :font-color="'#680AE3'" 
                :border-color="'#680AE3'"
                :outline="true" 
                height="200px"
                width="200px"
                style="margin: 4px;"
            />
            <Hydrograph 
                :label="state.disk.name" 
                :value="state.disk.value" 
                :font-size="18" 
                :font-color="'#16F171'" 
                :border-color="'#16F171'" 
                :outline="true"
                height="200px"
                width="200px"
                style="margin: 4px;"
            />
    </el-scrollbar>

    </div>
</template>
  
<script setup>
import {
    reactive, nextTick,
    getCurrentInstance, computed,
    onBeforeMount,// 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate,// 在组件修改之前执行的函数
    onUpdated,
} from 'vue'
import useTheme from "@e-hci/shared--hooks/src/use-theme";
const {theme} =useTheme();
import {Hydrograph,VIcon} from '@e-hci/shared--modules'
const { proxy } = getCurrentInstance();
const _this = proxy;
const props = defineProps({
})

let myChartAry = {}
const state = reactive({
    cpu: { name: 'CPU使用', value: '0.7577', },
    memory: { name: '内存占用', value: '0.35', },
    disk: { name: '磁盘使用', value: '0.272' },
})
const showMore=function(){
    alert(1)
}
const initCpu = function () {
    
}

const initMemory = function () {
   
}


const initDisk = function () {
    
}
const Initializer = function () {
    initCpu()
    initMemory()
    initDisk()
}


onBeforeMount(() => {
});
onMounted(() => {
    nextTick(function () {
        window.addEventListener('resize', function () {
            
        })
        Initializer();
    });
});
onBeforeUpdate(() => {
});
onUpdated(() => {

});

</script>
<style rel="stylesheet/scss" lang="scss" scoped></style>