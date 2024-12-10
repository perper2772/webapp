<!--
 * @Author: actor
 * @Date: 2024-10-14 14:28:15
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-06 16:12:21
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\editor\CanvasEditor.vue
 * @Description: canvas-editor
-->
<template>
  <div class="canvas-editor-main w-pct-100 h-pct-100 fx-col-c">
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
    <div style="background-color: #fff; border-top: 1px solid #c6c6c6; height: 20px">底部工具栏目</div>
  </div>
  <!-- <div>
    <button @click="handleMin">缩小</button>
    <button @click="handleAdd">放大</button>
  </div> -->
</template>

<script setup lang="ts">
  import { onMounted, Ref, ref } from 'vue'
  import EditorToolBar from '../components/tool/EditorToolBar.vue'
  import createCanvasEdtior from './CreateCanvasEdtior'
  import '../assets/font/iconfont'
  // import { editorOption } from '../dataset/constant/Editor'

  //模拟的数据
  import { elementList } from '../dataset/mock/tmplJson'

  // 初始化
  let refCanvasContainer: Ref<HTMLDivElement | null> = ref(null)

  const tt = () => {
    ;(refCanvasContainer.value as HTMLDivElement).innerHTML = ''
    createCanvasEdtior({
      container: refCanvasContainer.value!,
      elementList: {
        header: {
          elementList: elementList.header,
          rowList: [],
          top: 30,
          disabled: false,
          headerHeight: 0,
        },
        body: {
          elementList: elementList.body,
          rowList: [],
          pageElmentList: [],
          bodyHeight: 0,
        },
        footer: {
          elementList: elementList.footer,
          rowList: [],
          bottom: 30,
          disabled: false,
          footerHeight: 0,
        },
      },
      currentPaper: {
        name: 'A4',
        width: Math.floor(210 * (96 / 25.4)),
        height: Math.floor(297 * (96 / 25.4)),
        direction: {
          label: '纵向',
          value: 'vertical',
        },
        margin: {
          name: '窄',
          // marginTop:Math.floor(8*(96/25.4)),
          // marginBottom: 100,
          // marginRight: 40,
          // marginLeft: 40,
          marginTop: Math.floor(30 * (96 / 25.4)),
          marginBottom: Math.floor(25.4 * (96 / 25.4)),
          marginRight: Math.floor(19.1 * (96 / 25.4)),
          marginLeft: Math.floor(19.1 * (96 / 25.4)),
        },
        // headerHeight: 0,
        // footerHeight: 0,
        headerMaxHeight: 0,
        footerMaxHeight: 0,
      },
    })
  }

  // const handleMin = () => {
  //   editorOption.scale! -= 0.1
  //   tt()
  // }
  // const handleAdd = () => {
  //   editorOption.scale! += 0.1
  //   tt()
  // }

  // 组件被挂载后，创建canvas编辑器
  onMounted(() => {
    tt()
  })
</script>

<style lang="scss">
  /**
  * 公用样式
  */
  @import '../assets/style/base.scss';

  .editor-main {
    background-color: var(--whiteGray);
    margin: 0 auto;
    overflow: auto;
    .canvas-container {
      canvas {
        box-shadow: 0 0 0 1px var(--mediumgray);
      }
    }
  }
</style>
