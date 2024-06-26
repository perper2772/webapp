<template>
    <div style="width:100%;height:100%;">
            <div style="padding:2px;">
                <div class="v-table-toolbar border-bottom">
                    <el-input v-model="state.val" style="width:200px;"  placeholder="value">
                    </el-input>
                    <el-button type="primary"  style="margin-left: 4px;" @click="execute">执行</el-button>
                </div>
            </div>
            <div class="flex-column" style="padding:2px;height: calc(100% - 64px);">
               {{ global_val }}
            </div>
    </div>
</template>
    
<script setup>
import {
    inject, ref, toRefs, reactive, computed, nextTick, watch,
    onBeforeMount,// 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate,// 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount,// 在组件卸载之前执行的函数
    onUnmounted
} from 'vue'
import {useGlobalStore} from '@e-hci/shared--stores'
//import {func} from "@e-hci/shared--utils"
//import {useTheme} from "@e-hci/shared--hooks";
//const {theme} =useTheme();
const state = reactive({
    val:''
})
const GlobalStore= useGlobalStore();
const execute= function () {
    GlobalStore.SET_GLOBAL_VAL("V1",state.val)
}
const global_val = computed(() => {
    return GlobalStore.VAL('V1');
})

onMounted(() => {

});

</script>
    
<style rel="stylesheet/scss" lang="scss" scoped>

</style>
    