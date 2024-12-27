<!--
 * @Author: actor
 * @Date: 2024-12-05 11:09:16
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-27 18:33:31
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
      </div>
    </div>

    <!-- 底部栏 -->
    <EditorBottomBar
      :scale="!!tmplData.scale ? tmplData.scale : editorOption.scale"
      @updateFullScreen="getUpdateFullScreen"
      @updateEditorScale="getUpdateEditorScale"
    />
  </div>
</template>

<script setup lang="ts">
  import { nextTick, Ref, ref, watch } from 'vue'
  import '../assets/font/iconfont'
  import EditorToolBar from '../components/bar/EditorToolBar.vue'
  import EditorBottomBar from '../components/bar/EditorBottomBar.vue'
  import { editorOption } from '../dataset/constant/Editor'
  // import { IEditorConfig } from '../interface/IEditor'
  import { IconClass } from '../dataset/enum/IconClass'
  import EditorInstance from './Index'

  //模拟后端返回来传到当前组件的文书数据(即为调用该组件父组件穿过的props值)
  import { tmplJson } from '../dataset/mock/tmplJson'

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
  console.log('----------进入到编辑器页面')

  /**
   * 初始化数据
   */
  let refCanvasContainer: Ref<HTMLDivElement | null> = ref(null),
    refEditMain: Ref<HTMLDivElement | null> = ref(null),
    tmplData: Ref<any> = ref({})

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
    return EditorInstance(container, tmplData.value, false).saveData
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
</style>
