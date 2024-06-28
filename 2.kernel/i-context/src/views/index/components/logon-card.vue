<template>
  <div class="flex-row" style="height:100%;width:100%;justify-content:flex-start;">
        <div class="flex-column" style="width:120px;height: 100%;padding: 4px;">
          <div class="flex-column user-avatar">
            <el-avatar :size="80" :src="state.Avatar"></el-avatar>
          </div>
          <div class="flex-row user-action">
            <el-tooltip content="用户信息" placement="bottom">
                    <el-button @click="initUser" :style="{ 'background': theme.color, 'color': '#fff','width':'50px','margin-left':'0px' }">
                        <v-icon value="el#Edit" :size="'12px'" :color="'#fff'"/>
                    </el-button>
            </el-tooltip>
            <el-tooltip content="切换科室" placement="bottom">
                    <el-button @click="initAccess" :style="{ 'background': theme.color, 'color': '#fff','width':'50px','margin-left':'0px' }">
                        <v-icon value="el#Expand" :size="'12px'" :color="'#fff'"/>
                    </el-button>
            </el-tooltip>

          </div>
        </div>
        <div class="flex-column" style="width:calc(100% - 120px);padding: 4px;">
            <v-form>
                <v-form-item :label="item.label" width="50%" label-width="80px" v-for="(item, index) in state.data">
                  <el-tooltip :content="item.value" placement="bottom">
                    <span style="white-space: nowrap;overflow: hidden;text-overflow: ellipsis;">{{ item.value }}</span>
                  </el-tooltip>
                </v-form-item>
            </v-form>
        </div>

        <!-- 切换角色窗口 -->
        <VWindow v-if="state.AccessVisible" v-model="state.AccessVisible" modal :init-height="state.wheight"
            :init-width="state.wwidth">
            <template #head>
                <div>切换科室</div>
            </template>
            <div class="flex-column" style="width:100%;height:100%;">
                <RoleCard/>
            </div>
        </VWindow>

  </div>


  
</template>
  
<script setup>
import {
  reactive,
  getCurrentInstance, computed,
  onBeforeMount,// 在组件挂载之前执行的函数
  onMounted,
  onBeforeUpdate,// 在组件修改之前执行的函数
  onUpdated,
} from 'vue'

import {VWindow,VIcon,VForm,VFormItem} from '@e-hci/shared--modules'
import RoleCard from './role-card.vue'
import {func} from "@e-hci/shared--utils"
import {useTheme} from "@e-hci/shared--hooks";
const {theme} =useTheme();

const props = defineProps({
})
//const {global,item,index} = toRefs(props)
const state = reactive({
  Avatar: '/image/avatar/Avatar.jpg',
  UserVisible:false,
  AccessVisible:false,
  wheight: '400px',
  wwidth: '400px',
  data:[],
  LOGON:null,
})
const initUser=function(){
  state.UserVisible = true;
}
const initAccess=function(){
  state.AccessVisible = true;
}
const Initializer = function () {
  state.LOGON = func.GET_LOGON();
  if(state.LOGON){
    state.data=[
      {label:'用户账号',value:state.LOGON['USER.CODE']},
      {label:'用户名称',value:state.LOGON['USER.NAME']},
      {label:'组织编码',value:state.LOGON['ORG.CODE']},
      {label:'组织名称',value:state.LOGON['ORG.NAME']},
      {label:'科室编码',value:state.LOGON['DEP.CODE']},
      {label:'科室名称',value:state.LOGON['DEP.NAME']},
      {label:'角色编码',value:state.LOGON['ROLE.CODE']},
      {label:'角色名称',value:state.LOGON['ROLE.NAME']},
    ]
  }
}

const resize = function () {//设置表格和表单高度
    //获取窗口高度
    var height = window.innerHeight * 0.6;
    var width = window.innerWidth * 0.5;
    state.wheight = height + 'px';
    state.wwidth = width + 'px';
}
onBeforeMount(() => {
});
onMounted(() => {
  resize()
  Initializer();
});
onBeforeUpdate(() => {
});
onUpdated(() => {
 
});
</script>
  
<style rel="stylesheet/scss" lang="scss" scoped>
.user-avatar{
  width:120px;
  justify-content:flex-start;
  align-items:center;
}
.user-action{
  width: 100%;
  padding-top: 16px;
  justify-content: space-around;
  align-items:flex-start;
  flex-wrap: wrap;
}
</style>