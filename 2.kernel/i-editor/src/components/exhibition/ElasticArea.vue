<!--
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-09 17:43:38
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-24 13:15:25
 * @FilePath: \webapp\2.kernel\i-editor\src\components\exhibition\ElasticArea.vue
 * @Description:弹出窗封装内容区
-->
<template>
  <!-- 弹出框 -->
  <Elastic
    :visible="props.PopUp.visible"
    :width="props.PopUp.width"
    :height="props.PopUp.height"
    :button="props.PopUp.button"
    :buttonText="props.PopUp.buttonText"
    @confirm="confirm"
  >
    <template v-slot:header> {{ props.PopUp.title }} </template>
    <!-- 内容区 -->
    <!-- 时间选择框 -->
    <dateSelection
      v-show="props.PopUp.elementType == ElementType.DATE"
      :data="props.PopUp.data"
      :visible="props.PopUp.visible"
    ></dateSelection>
    <!-- 签名 -->
    <Signature v-show="props.PopUp.elementType == ElementType.SIGNATURE" :data="props.PopUp.data"></Signature>
    <!-- 页面配置 -->
    <PageSetting
      v-show="PopUp.elementType == ElementType.PAGE_SIZE || PopUp.elementType == ElementType.PAGE_MARGIN"
      :visible="PopUp.visible"
    />
    <!-- 月经史 -->
    <MenstrualHistory v-show="PopUp.elementType == ElementType.MENSTRUAL_HISTORY" :visible="PopUp.visible" />
    <!-- 特殊符号 -->
    <SpecialSymbol v-show="PopUp.elementType == ElementType.SPECIAL_SYMBOL" :visible="PopUp.visible" />
  </Elastic>
</template>

<script setup lang="ts">
  import { nextTick, Ref, ref, watch, defineAsyncComponent, reactive, defineProps } from 'vue'
  import { IPopUp } from '../../interface/IPopupData'
  import { popUpConfirmed } from '../../core/module/popup'
  import { ElementType, editHandleType } from '../../dataset/enum/ElementType'
  const Elastic = defineAsyncComponent(() => import('../popUpBox/Elastic.vue'))
  const dateSelection = defineAsyncComponent(() => import('./area/dateSelection.vue'))
  const Signature = defineAsyncComponent(() => import('./area/Signature.vue'))
  const PageSetting = defineAsyncComponent(() => import('./area/PageSetting.vue'))
  const MenstrualHistory = defineAsyncComponent(() => import('../events/components/MenstrualHistory.vue'))
  const SpecialSymbol = defineAsyncComponent(() => import('./area/SpecialSymbol.vue'))
  const props = defineProps({
    PopUp: {
      type: Object as () => IPopUp,
      default: (): IPopUp => ({
        visible: false,
        title: '',
        button: false,
        buttonText: '',
      }),
    },
  })

  const confirm = () => {
    popUpConfirmed()
  }
</script>

<style scoped lang="scss"></style>
