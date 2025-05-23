<!--
 * @Author: actor
 * @Date: 2023-11-13 15:42:40
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-16 10:13:33
 * @FilePath: \wos-web\2.kernel\i-editor\src\components\exhibition\area\Signature.vue
 * @Description: 签名插入组件
-->
<template>
  <div class="signature">
    <canvas ref="canvas" width="500" height="260" class="signatureCanvas" tabindex="0" @mousedown="onMouseDown" @click.prevent />
    <footer class="dialog-footer">
      <el-button @click="cancel">取消</el-button>
      <el-button type="success" @click.prevent="clearPanel">清空签名</el-button>
      <el-button type="primary" @click="confirm">确认签名</el-button>
    </footer>

    <div ref="refInsertComponent" style="display: none">
      <img
        class="signature-img"
        :src="imgUrl"
        :contenteditable="false"
        :config="JSON.stringify(state)"
        :type="state.type"
        :enType="state.enType"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * 文件和库导入
   * */
  import { ref, Ref, nextTick, reactive } from 'vue'
  import { dataRecovery, popUpConfirmed } from '../../../core/module/popup'
  import { IElement } from '../../../interface/IElementList' // 引入类型
  import { textImageInput } from '../../../dataset/constant/ElasticArea' // 引入数据
  const props = defineProps({
    data: {
      type: Object as () => IElement,
      default: textImageInput,
    },
  })
  /**
   * 初始化数据
   * */
  const refInsertComponent: Ref<HTMLElement | null> = ref(null), // 初始化组件插入节点
    canvas: Ref<HTMLCanvasElement | null> = ref(null), // 初始化签名板节点
    isCanvas: Ref<boolean> = ref(false), // 初始化签名版子是否有内容
    imgUrl: Ref<string> = ref(''),
    state = reactive({
      type: '电子签名',
      enType: 'signature',
    })

  /**
   * 函数方法
   * */
  // 开始签名
  const onMouseDown = (e: any): void => {
    const el: any = e.target || e.srcElement,
      ctx: any = el.getContext('2d')

    ctx.lineWidth = 5 * window.devicePixelRatio
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(e.offsetX, e.offsetY)
    ctx.lineTo(e.offsetX, e.offsetY)
    ctx.strokeStyle = '#000'
    ctx.stroke()
    el.onmousemove = (e: any): void => {
      if (e.which === 0) {
        el.onmousemove = null
        el.onmouseup = null
        return
      }
      ctx.lineTo(e.offsetX, e.offsetY)
      ctx.stroke()
    }
    el.onmouseup = (): void => {
      el.onmousemove = null
      el.onmouseup = null
    }
    el.focus()
    isCanvas.value = true
  }
  const cancel = () => {
    dataRecovery()
    setTimeout((): void => {
      if (!isCanvas.value) return
      clearPanel()
    })
  }
  // 清空签名
  const clearPanel = (): void => {
    nextTick((): void => {
      const ctx: any = (canvas.value as HTMLCanvasElement).getContext('2d')
      // clearRect(清除的起点x轴,清除的起点y轴,清除画布的宽,清除画布的高);
      ctx.clearRect(0, 0, (canvas.value as HTMLCanvasElement).width, (canvas.value as HTMLCanvasElement).height)
    })
    isCanvas.value = false
  }
  // 确认签名
  const confirm = (): void => {
    nextTick((): void => {
      try {
        // 创建一个空canvas对象
        const blank = document.createElement('canvas') as HTMLCanvasElement
        blank.width = Math.floor((canvas.value as HTMLCanvasElement).width / 6)
        blank.height = Math.floor((canvas.value as HTMLCanvasElement).height / 6)
        imgUrl.value = (canvas.value as HTMLCanvasElement).toDataURL()
        props.data.url = imgUrl.value
        props.data.height = blank.height
        props.data.width = blank.width
        popUpConfirmed() // 确认签名
      } catch (e: any) {
        console.warn(e)
      }
      cancel()
    })
  }
</script>
<style scoped lang="scss">
  .signature {
    .signatureCanvas {
      border: 1px dashed #409eff;
      background-color: #f2f2f2;
      border-radius: 4px;
      cursor:
        url('data:image/png;base64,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')
          0 32,
        auto;
    }
  }
</style>
