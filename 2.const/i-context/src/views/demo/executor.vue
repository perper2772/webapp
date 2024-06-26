<template>
<div class="content flex-row">
    <div style="width:100%;height:100%;">
            <div style="padding:2px;">
                <div class="v-table-toolbar border-bottom">
                    <el-input v-model="state.chainId" style="width:200px;" size="small" placeholder="chainId">
                    </el-input>
                    <el-button type="primary" size="small" style="margin-left: 4px;" @click="execute">执行</el-button>
                </div>
            </div>
            <div class="flex-column" style="padding:2px;height: calc(100% - 64px);">
               {{ state.response }}
            </div>
    </div>
</div>

</template>

<script setup>
import {
    ref, reactive, nextTick,onMounted
} from 'vue'
import {http,tool,func} from "@e-hci/shared--utils"

const state = reactive({
    LOGON: null,
    chainId:'chain1',
    args:{
        P1:'123'
    },
    response:{}
})

const execute= function () {
    const url = APP_GLOBAL.API['BASE']['kernel-execute'];
    const params = { chainId:state.chainId ,args: JSON.stringify(state.args) };
    http.request('post', url, params).then((response) => {
        state.response=response
    })
}

const resize = function () {//设置表格和表单高度
    var height = window.innerHeight * 0.5;
    var width = window.innerWidth * 0.5;
    state.wheight = height + 'px';
    state.wwidth = width + 'px';
}
const Initializer = function () {

}
onMounted(() => {

});
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.content {
    height: 100%;
    width: 100%;
}
</style>
