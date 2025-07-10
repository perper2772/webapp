<!--
 * @Author: actor
 * @Date: 2024-12-05 11:09:16
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-07-09 15:49:08
 * @FilePath: \wos-web\2.kernel\i-editor\src\editor\Editor.vue
 * @Description: 编辑器
-->
<template>
  <div class="emr-editor">
    <!-- <el-button @click='handleSave'>保存</el-button> -->
    <div ref="refEditMain" :class="['canvas-editor-main w-pct-100 h-pct-100 fx-col-c left-editor']">
      <!-- 顶部工具栏目 -->
      <EditorToolBar />
      <EditorEditBar />

      <!-- 编辑器主体 -->
      <div class="editor-main w-pct-100 fx-col-c fx-1">
        <div class="editor-container">
          <!-- 编辑器加载创建的元素节点 -->
          <div ref="refCanvasContainer" class="canvas-container"></div>

          <!-- 公共组件 -->
          <!-- 光标 -->
          <div class="editor-cursor cursor-animation"></div>
          <!-- 表格拖动提示线 -->
          <div class="editor-table-line"></div>
          <textarea class="editor-textarea" autocomplete="off"></textarea>

          <!-- 页眉，页脚操作区框 -->
          <div class="editor-zone">
            <!-- <span class="info">页眉</span>
          <span class="line"></span> -->
          </div>

          <!-- 页眉，页脚操作提示文字 -->
          <span class="editor-handle-info fs-px-13 p-all-5 br-all-4"></span>
        </div>
      </div>

      <!-- 底部栏 -->
      <!-- <EditorBottomBar
        :scale="!!tmplData.scale ? tmplData.scale : editorOption.scale"
        @updateFullScreen="getUpdateFullScreen"
        @updateEditorScale="getUpdateEditorScale"
      /> -->
      <!-- 弹出框 -->
      <ElasticArea :PopUp="state.PopUp"></ElasticArea>
      <!-- 下拉框 -->
      <DropDownBox
        :modelValue="state.dropDownBoxData.modelValue"
        :data="state.dropDownBoxData.data"
        :mousePosition="state.dropDownBoxData.mousePosition"
      >
      </DropDownBox>
    </div>
    <div
      v-if="props.mode === EditorMode.DESIGN"
      class="right-config"
      :class="{
        'slide-in': state.sideConfigForm.modelValue,
        'slide-out': !state.sideConfigForm.modelValue,
      }"
      v-show="state.sideConfigForm.modelValue"
      style="width: 350px; height: 100%"
    >
      <Broadside :inst="inst" :sideConfig="state.sideConfigForm"></Broadside>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, Ref, ref, watch, defineAsyncComponent, reactive } from 'vue'
  import '../assets/font/iconfont'
  import '../assets/font/iconfont.scss'
  import EditorToolBar from '../components/bar/EditorToolBar.vue'
  import EditorEditBar from '../components/bar/EditorEditBar.vue'
  // import EditorBottomBar from '../components/bar/EditorBottomBar.vue'
  // import { editorOption } from '../dataset/constant/Editor'
  import { popUp, dropDownBoxs, sideConfigForm } from '../dataset/constant/PopupData'
  // import { IEditorConfig } from '../interface/IEditor'
  // import { IconClass } from '../dataset/enum/IconClass'
  import { EditorMode } from '../dataset/enum/Editor'
  import { getInterfaceData } from '../utils/callingInterface'
  import EditorInstance from './Index'

  //模拟后端返回来传到当前组件的文书数据(即为调用该组件父组件穿过的props值)
  // import { tmplJson } from '../dataset/mock/tmplJson'

  const DropDownBox = defineAsyncComponent(() => import('../components/popUpBox/DropDownBox.vue'))
  const ElasticArea = defineAsyncComponent(() => import('../components/exhibition/ElasticArea.vue'))
  const Broadside = defineAsyncComponent(() => import('../components/broadside/Broadside.vue'))
  /**
   * 父组件值
   */
  const props = defineProps({
    mode: {
      type: String,
      default: EditorMode.DESIGN,
    },
    zoomAuto: {
      type: Boolean,
      default: false,
    },
    // tmplData 父组件转成字符串的形式传入进来
    tmplData: {
      type: String,
      default: '',
    },
  })

  /**
   * 初始化数据
   */
  let refCanvasContainer: Ref<HTMLElement | null> = ref(null),
    refEditMain: Ref<HTMLElement | null> = ref(null),
    tmplData: Ref<any> = ref({}),
    inst: Ref<any> = ref(null)

  //下拉框 弹出框、侧边配置项数据
  const state = reactive({
    dropDownBoxData: dropDownBoxs,
    PopUp: popUp,
    sideConfigForm: sideConfigForm,
  })

  /**
   * 监听器
   */
  watch(
    () => props.tmplData,
    () => {
      if (!props.tmplData) return
      // console.log('----------传入到编辑器的数据', JSON.parse(props.tmplData))
      // 传入到编辑器数据(JSON.parse(props.tmplData))的三种类型：
      // 1、数组 ———— 多个文书
      // 2、对象 ———— 单个文书
      // 3、空对象或者字符串 ———— 新增的文书
      tmplData.value = JSON.parse(props.tmplData)
      // console.log(22222222, tmplData.value)
      // 模拟数据
      // tmplData.value = tmplJson
      nextTick(() => {
        let container: HTMLElement = refCanvasContainer.value!
        // EditorInstance(container, tmplData.value)
        inst.value = EditorInstance({ container, tmplData: tmplData.value, mode: props.mode, zoomAuto: props.zoomAuto })

        // 获取编辑器的数据
        // setTimeout(() => {
        //   console.log('保存的数据:', EditorInstance().getCanvasData())
        // }, 3000)
      })
    },
    {
      deep: true,
      immediate: true,
    }
  )
  getInterfaceData()
  /**
   * 函数方法
   */
  // 是否全屏显示
  // const getUpdateFullScreen = (val: boolean) => {
  //   if (val) {
  //     refEditMain.value!.classList.remove(IconClass.EXIT_FULL_SCREEN)
  //     refEditMain.value!.classList.add(IconClass.FULL_SCREEN)
  //   } else {
  //     refEditMain.value!.classList.remove(IconClass.FULL_SCREEN)
  //     refEditMain.value!.classList.add(IconClass.EXIT_FULL_SCREEN)
  //   }
  // }

  // 放大缩小编辑器
  // const getUpdateEditorScale = (val: number) => {
  //   tmplData.value.scale = val
  //   // tmplJsonFn()
  // }

  // const handleMin = () => {
  //   editorOption.scale! -= 0.1
  //   tt()
  // }
  // const handleAdd = () => {
  //   editorOption.scale! += 0.1
  //   tt()
  // }

  // const handleSave = ()=>{
  //    console.log('保存的数据:', EditorInstance().getCanvasData())
  // }

  const getEditor = () => {
    // let saveData = EditorInstance().getCanvasData()
    let saveData = inst.value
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
  //编辑器
  .emr-editor {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    width: 100%;
    height: 100%;
    position: relative;
    //编辑器主体
    .left-editor {
      flex: 1;
      width: 100%;
      height: 100%;
      overflow: auto;
    }
    .right-config {
      z-index: 99;
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      background-color: #fff;
      box-shadow: -4px 0 8px rgba(0, 0, 0, 0.1); // 添加左侧边框阴影
      transition:
        transform 0.3s ease-in-out,
        opacity 0.3s ease-in-out;
      overflow: auto;
      &.slide-in {
        opacity: 1;
      }
      &.slide-out {
        transform: translateX(100%);
        opacity: 0;
      }
    }
  }
  .canvas-editor-main {
    border: 1px solid var(--lightGray);
    position: relative;
  }

  .editor-main {
    background-color: #f5f5f5;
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
    background-color: var(--white);
  }
  .exitFullScreen {
    animation: zoomOut 0.2s ease-out;
  }
  .editor-cursor {
    width: 2px;
    display: none;
    height: 20px;
    position: absolute;
    outline: none;
    background-color: var(--black);
    pointer-events: none;
    &.cursor-animation {
      animation-duration: 1s;
      animation-iteration-count: infinite;
      animation-name: cursorAnimation;
    }
  }
  .editor-table-line {
    height: 100%;
    position: absolute;
    top: 0px;
    left: 0px;
    outline: none;
    user-select: none;
    pointer-events: none;
  }
  .editor-textarea {
    width: 100px;
    height: 30px;
    min-width: 0;
    min-height: 0;
    margin: 0;
    padding: 0;
    left: 0;
    top: 0;
    letter-spacing: 0;
    font-size: 12px;
    position: absolute;
    z-index: -1;
    outline: none;
    resize: none;
    border: none;
    overflow: hidden;
    color: transparent;
    user-select: none;
    caret-color: transparent;
    background-color: transparent;
  }
  .editor-zone {
    .line {
      position: absolute;
      top: 30px;
      left: 0;
      width: 100%;
      height: 1px;
      border-top: 1px dashed var(--jetBlack);
    }
    .info {
      font-size: 14px;
      background: var(--whiteBlue);
      padding: 0 10px;
      position: absolute;
      top: 30px;
      left: 5px;
    }
  }
  .editor-handle-info {
    color: var(--white);
    background-color: var(--black);
    min-width: 88px;
    display: none;
    align-items: center;
    height: 30px;
    white-space: nowrap;
    position: fixed;
    opacity: 0.9;
    padding: 0 5px;
    border-radius: 4px;
    z-index: 9;
    transition: all 0.3s;
    outline: none;
    user-select: none;
    pointer-events: none;
    transform: translate(5px, 5px);
    box-shadow: 0 0 5px var(--darkgray);
  }
</style>
