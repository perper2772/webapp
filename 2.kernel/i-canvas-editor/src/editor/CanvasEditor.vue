<!--
 * @Author: actor
 * @Date: 2024-10-14 14:28:15
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-11-25 15:19:40
 * @FilePath: \canvas-editor-for-me\src\editor\editor\Editor.vue
 * @Description: canvas-editor
-->
<template>
  <div>
    <button @click="handleMin">缩小</button>
    <button @click="handleAdd">放大</button>
  </div>
  <!-- 编辑器加载创建的元素节点 -->
  <div class="editor">
    <div class="editor-main">
      <div ref="refCanvasContainer" class="canvas-container"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { onMounted, Ref, ref } from 'vue'
  import createCanvasEdtior from './CreateCanvasEdtior'
  import { editorOption } from '../dataset/constant/Editor'

  //模拟的数据
  import { elementList } from './mock'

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

  const handleMin = () => {
    editorOption.scale! -= 0.1
    tt()
  }
  const handleAdd = () => {
    editorOption.scale! += 0.1
    tt()
  }

  // 组件被挂载后，创建canvas编辑器
  onMounted(() => {
    tt()
  })
</script>

<style lang="scss">
  .editor {
    background: #e4e5e6;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    overflow: auto;
    padding: 15px 15px 0;
    position: relative;
  }
  .canvas-container {
    margin: 0 auto;
    width: fit-content;
    canvas {
      // box-shadow: #9ea1a566 0 2px 12px;
      box-shadow: #c6c6c6 0 0 0 1px;
    }
  }
</style>
