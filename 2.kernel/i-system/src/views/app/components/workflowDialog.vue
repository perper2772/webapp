<template>
  <VWindow title="菜单配置" v-model="dialogVisible" width="460px">
    <el-form :model="state.menuForm" label-width="120" onsubmit="return false;">
      <el-form-item label="菜单编码" prop="menuCode">
        <el-input disabled v-model="state.menuForm.menuCode">
          <template #suffix>
            <el-icon class="el-input__icon">
              <edit />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item label="父级菜单" prop="menuPid">
        <v-combogrid
          v-model="state.menuForm.menuPid"
          :row-key="'menuId'"
          :data="props.MENU_Ary"
          :fields="['menuId', 'menuName']"
          :pid="'menuPid'"
          :height="'300'"
          :width="'400'"
          :columns="[{ prop: 'menuName', title: '名称' }]"
          :requestJSON-event="['change', 'enter']"
        ></v-combogrid>
      </el-form-item>
      <el-form-item label="菜单名称" prop="menuName">
        <el-input v-model="state.menuForm.menuName" maxlength="30">
          <template #suffix>
            <el-icon class="el-input__icon">
              <edit />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item label="关联视图" prop="viewId">
        <v-combogrid
          v-model="state.menuForm.viewId"
          v-model:inputlabel="state.menuForm.viewName"
          :url="state.appviewUrl"
          pagination
          filterCode="keyword"
          :pageSizes="[10, 20, 50, 100]"
          :fields="['viewId', 'viewName']"
          :width="'460'"
          :height="'300'"
          :columns="[
            { prop: 'appCode', title: '名称编码' },
            { prop: 'viewName', title: '名称' },
          ]"
          :requestJSON-event="['change', 'enter']"
        ></v-combogrid>
      </el-form-item>

      <el-row>
        <el-col :span="8">
          <el-form-item label="菜单序号" prop="menuNo">
            <el-input v-model="state.menuForm.menuNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="菜单图标" prop="menuIcon">
            <v-icon-option v-model="state.menuForm.menuIcon" size="16px"></v-icon-option>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="展示菜单" prop="menuState">
            <el-switch
              active-color="#13ce66"
              inactive-color="#ff4949"
              active-value="Y"
              inactive-value="N"
              v-model="state.menuForm.menuState"
            >
            </el-switch>
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="打开方式" prop="menuOpen">
        <el-radio-group v-model="state.menuForm.menuOpen">
          <el-radio value="VF">应用内页签</el-radio>
          <el-radio value="VW">应用内窗口</el-radio>
          <el-radio value="NW">浏览器窗口</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="是否缓存" prop="menuKeepAlive">
        <el-radio-group v-model="state.menuForm.menuKeepAlive">
          <el-radio :value="true">是</el-radio>
          <el-radio :value="false">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="关闭是否通知子应用" prop="menuKeepAlive">
        <el-radio-group v-model="state.isCloseTabBarRouteFromSubApp">
          <el-radio :value="true">是</el-radio>
          <el-radio :value="false">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="url参数" prop="extensionFields">
        <el-input v-model="state.menuForm.extensionFields.urlParams" maxlength="300"> </el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="onSaveM" :loading="state.moduleLoading">保存</el-button>
    </template>
  </VWindow>
</template>

<script setup>
  import { reactive, computed, getCurrentInstance } from 'vue'
  import { message } from '@e-hit/shared--utils'

  const { proxy } = getCurrentInstance()
  const _this = proxy

  // 子组件触发父组件方法
  const emits = defineEmits(['update:modelValue', 'done'])

  // 弹框开关
  const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  // 接收父组件传来的方法
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    form: {
      type: Object,
      default: () => ({}),
    },
    MENU_Ary: {
      type: Array,
      default: () => [],
    },
  })

  const state = reactive({
    menuForm: { ...props.form },
    appviewUrl: APP_GLOBAL.API['BASIS']['appview-list'],
    isCloseTabBarRouteFromSubApp: props.form.extensionFields?.isCloseTabBarRouteFromSubApp || false,
  })

  // 业务操作
  const onSaveM = function (data) {
    // 新增修改Api 调用方法
    const url = APP_GLOBAL.API['BASIS']['work-flow-menu-save']

    state.moduleLoading = true
    state.menuForm.extensionFields = {
      ...state.menuForm.extensionFields,
      isCloseTabBarRouteFromSubApp: state.isCloseTabBarRouteFromSubApp,
    }
    let params = {
      ...state.menuForm,
      extensionFields: JSON.stringify(state.menuForm.extensionFields || {}),
    }
    if (!params.menuPid) params.menuPid = 0
    _this.$http
      .requestJSON('post', url, params)
      .then((res) => {
        if (res.data) {
          message(res.message, 'success')
          state.MENU_FormVisible = false
          emits('done')
        }
      })
      .finally(() => {
        state.moduleLoading = false
      })
  }

  const init = () => {
    console.log('初始化')
    console.log(props.form)
  }

  init()
</script>

<style lang="scss" scoped></style>
