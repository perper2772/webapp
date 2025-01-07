<!--
 * @Author: actor
 * @Date: 2024-12-05 11:09:16
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-07 10:22:40
 * @FilePath: \webapp\2.kernel\i-editor\src\editor\Editor.vue
 * @Description: 编辑器
-->
<template>
  <div ref="refEditMain" :class="['canvas-editor-main w-pct-100 h-pct-100 fx-col-c']">
    <!-- 顶部工具栏目 -->
    <EditorToolBar />

    <!-- 编辑器主体 -->
    <div class="editor-main w-pct-100 fx-col-c fx-1 pt-15">
      <div class="editor-container">
        <!-- 编辑器加载创建的元素节点 -->
        <div ref="refCanvasContainer" class="canvas-container"></div>
        <!-- 公共组件 -->
        <div class="editor-cursor cursor-animation"></div>
      </div>
    </div>

    <!-- 底部栏 -->
    <EditorBottomBar
      :scale="!!tmplData.scale ? tmplData.scale : editorOption.scale"
      @updateFullScreen="getUpdateFullScreen"
      @updateEditorScale="getUpdateEditorScale"
    />
    <!-- 弹出框 -->
    <Elastic
      :visible="state.PopUp.visible"
      :width="state.PopUp.width"
      :height="state.PopUp.height"
      :button="state.PopUp.button"
      :buttonText="state.PopUp.buttonText"
    >
      <template v-slot:header> {{ state.PopUp.title }} </template>
      <div>1</div>
    </Elastic>
    <!-- 下拉框 -->
    <DropDownBox
      :modelValue="state.dropDownBoxData.modelValue"
      :data="state.dropDownBoxData.data"
      :mousePosition="state.dropDownBoxData.mousePosition"
    >
    </DropDownBox>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, Ref, ref, watch, defineAsyncComponent, reactive } from 'vue'
  import '../assets/font/iconfont'
  import EditorToolBar from '../components/bar/EditorToolBar.vue'
  import EditorBottomBar from '../components/bar/EditorBottomBar.vue'
  import { editorOption } from '../dataset/constant/Editor'
  import { popUp, dropDownBoxs } from '../dataset/constant/PopupData'
  // import { IEditorConfig } from '../interface/IEditor'
  import { IconClass } from '../dataset/enum/IconClass'
  import EditorInstance from './Index'

  //模拟后端返回来传到当前组件的文书数据(即为调用该组件父组件穿过的props值)
  import { tmplJson } from '../dataset/mock/tmplJson'

  const DropDownBox = defineAsyncComponent(() => import('../components/popUpBox/DropDownBox.vue'))
  const Elastic = defineAsyncComponent(() => import('../components/popUpBox/Elastic.vue'))
  /**
   * 父组件值
   */
  const props = defineProps({
    model: {
      type: String,
      default: '',
    },
    tmplData: {
      type: String,
      default: '',
    },
  })

  /**
   * 初始化数据
   */
  let refCanvasContainer: Ref<HTMLDivElement | null> = ref(null),
    refEditMain: Ref<HTMLDivElement | null> = ref(null),
    tmplData: Ref<any> = ref({})

  //下拉框 弹出框数据
  const state = reactive({
    dropDownBoxData: dropDownBoxs,
    PopUp: popUp,
  })

  /**
   * 监听器
   */
  watch(
    () => props.tmplData,
    () => {
      console.log('----------传入到编辑器的数据', JSON.parse(props.tmplData))
      // tmplData.value = JSON.parse(props.tmplData)
      // 模拟数据
      tmplData.value = tmplJson
      nextTick(() => {
        let container: HTMLDivElement = refCanvasContainer.value!
        EditorInstance(container, tmplData.value, true)
      })
    },
    {
      deep: true,
      immediate: true,
    }
  )

  /**
   * 函数方法
   */
  // 是否全屏显示
  const getUpdateFullScreen = (val: boolean) => {
    if (val) {
      refEditMain.value!.classList.remove(IconClass.EXIT_FULL_SCREEN)
      refEditMain.value!.classList.add(IconClass.FULL_SCREEN)
    } else {
      refEditMain.value!.classList.remove(IconClass.FULL_SCREEN)
      refEditMain.value!.classList.add(IconClass.EXIT_FULL_SCREEN)
    }
  }

  // 放大缩小编辑器
  const getUpdateEditorScale = (val: number) => {
    tmplData.value.scale = val
    // tmplJsonFn()
  }

  // const handleMin = () => {
  //   editorOption.scale! -= 0.1
  //   tt()
  // }
  // const handleAdd = () => {
  //   editorOption.scale! += 0.1
  //   tt()
  // }

  const getEditor = () => {
    let container: HTMLDivElement = refCanvasContainer.value!
    let saveData = EditorInstance(container, tmplData.value, false).getCanvasData()
    return saveData
  }

  // 暴露子组件的方法
  defineExpose({
    getEditor,
  })

  /**
   * 钩子函数
   */
  // onMounted(() => {
  //   let container: HTMLDivElement = refCanvasContainer.value!
  //   EditorInstance(container, tmplData.value, true)
  // })
</script>

<style lang="scss">
  /**
  * 公用样式
  */
  @import '../assets/style/base.scss';

  .canvas-editor-main {
    border: 1px solid var(--whiteBlue);
    position: relative;
  }

  .editor-main {
    background-color: var(--lightGray);
    margin: 0 auto;
    overflow: auto;
    .canvas-container {
      canvas {
        box-shadow: 0 0 0 1px var(--mediumgray);
      }
    }
  }
  .fullScreen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    animation: zoomIn 0.2s ease-out;
    z-index: 99999999;
    background-color: #fff;
  }
  .exitFullScreen {
    animation: zoomOut 0.2s ease-out;
  }
  .editor-cursor {
    width: 1px;
    height: 20px;
    left: 305px;
    top: 146px;
    position: absolute;
    outline: none;
    background-color: #000;
    pointer-events: none;
    &.cursor-animation {
      animation-duration: 1s;
      animation-iteration-count: infinite;
      animation-name: cursorAnimation;
    }
  }
</style>
