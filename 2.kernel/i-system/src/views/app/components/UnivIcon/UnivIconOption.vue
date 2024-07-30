<template>
  <div
    class="icon-option"
    @click="init($event)"
    :style="[{ width: state.size, height: state.size }, state.style]"
    :class="[state.class]"
  >
    <el-popover :visible="state.visible" placement="bottom" :width="300" trigger="click" popper-style="padding:0px;">
      <template #reference>
        <UnivIcon :value="state.value" :size="state.size" :color="state.color" />
      </template>
      <template #default>
        <div class="flex-column" style="width: 100%; max-height: 320px; height: auto">
          <div class="v-table-toolbar border-bottom">
            <el-input
              v-model="state.keyword"
              style="width: 100%"
              suffix-icon="Search"
              placeholder="关键字"
              @keyup.enter.prevent="filter"
              @input="filter"
            >
            </el-input>
          </div>
          <div style="width: 100%; height: calc(100% - 32px)" class="flex-row icon-list">
            <div class="icon-item border" @click="select($event, item)" v-for="(item, index) in state.ICON_Ary" :key="index">
              <UnivIcon :value="item.type + '#' + item.value" :size="state.size" :color="state.color" :title="item.name" />
            </div>
          </div>
        </div>
      </template>
    </el-popover>
  </div>
</template>
<script setup>
  import {
    inject,
    ref,
    unref,
    toRefs,
    reactive,
    defineComponent,
    getCurrentInstance,
    computed,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount, // 在组件卸载之前执行的函数
    onUnmounted,
    watch,
    nextTick,
  } from 'vue'
  const { proxy } = getCurrentInstance()
  const _this = proxy
  import iconfontCss from './iconfont.json'
  import UnivIcon from './UnivIcon.vue'

  const themeColor = ref('red')

  const props = defineProps({
    modelValue: {
      type: String,
      default: () => {
        return ''
      },
    },
    size: {
      type: String,
      default: '14px',
    },
    color: {
      type: String,
      default: () => null,
    },
    style: {
      type: Object,
      default: () => {},
    },
    class: {
      type: [Object, String],
      default: () => {},
    },
  })
  const state = reactive({
    visible: false,
    keyword: '',
    ICON_Ary: APP_GLOBAL.ICONS,
    value: props.modelValue || 'element#CirclePlus',
    size: props.size,
    color: props.color,
    style: props.style,
    class: props.class,
  })
  const emits = defineEmits(['update:modelValue', 'click'])
  watch(
    () => state.modelValue,
    (value, prevValue) => {
      if (state.modelValue === props.modelValue) {
        return
      }
      emits('update:modelValue', value)
    }
  )

  // 组装数据，引入 iconfont 选择
  if (iconfontCss.glyphs) {
    iconfontCss.glyphs.map((icon) => {
      state.ICON_Ary.push({ label: icon.font_class, type: 'iconfont', value: `icon-${icon.font_class}`, ...icon })
    })
  }

  const filter = () => {
    const newArr = APP_GLOBAL.ICONS.filter((item, i, arr) => {
      return item.value.toLocaleLowerCase().indexOf(state.keyword.toLocaleLowerCase()) != '-1'
    })

    state.ICON_Ary = newArr
  }
  const select = function (e, item) {
    state.modelValue = item.type + '#' + item.value
    state.visible = false
    e.stopPropagation()
  }
  const leave = function () {
    console.log('leave')
  }
  const init = (e) => {
    state.visible = !state.visible
    e.stopPropagation()
  }
  watch(
    () => props,
    (newVal, oldVal) => {
      state.value = newVal.modelValue
      state.size = newVal.size
      state.color = newVal.color
      state.style = newVal.style
      state.class = newVal.class
    },
    { deep: true }
  )

  onMounted(() => {})

  onUnmounted(() => {})
</script>
<style rel="stylesheet/scss" lang="scss">
  .icon-option {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    align-content: center;
  }

  .icon-list {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: flex-start;
    overflow-x: hidden;
  }

  .icon-item {
    padding: 4px;
    cursor: pointer;
    margin: 2px;
  }

  .icon-item:hover {
    border-color: red;
  }
</style>
