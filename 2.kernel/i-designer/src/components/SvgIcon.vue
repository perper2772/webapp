<template>
  <!-- <div v-if="isExternal" :style="styleExternalIcon" class="svg-external-icon svg-icon" v-on="$attrs" />
  <img  v-else :src="getSvgUrl()" alt="logo" class="svg-icon" /> -->
  <el-icon v-if="isExternall" style="" class="svg-external-icon svg-icon" :class="svgClass"><Rank /></el-icon>
  <el-icon v-else class="svg-icon" :class="svgClass">
    <component :is="iconName" />
  </el-icon>
</template>

<script lang="ts">
  import { defineComponent, computed } from 'vue'
  import { isExternal } from '../utils'
  export default defineComponent({
    name: 'SvgIcon',
    props: {
      iconClass: {
        type: String,
        required: true,
      },
      className: {
        type: String,
        default: '',
      },
    },
    setup(props) {
      const isExternall = computed(() => isExternal(props.iconClass))
      const iconName = computed(() => `${props.iconClass}`)
      const svgClass = computed(() => {
        if (props.className) {
          return `svg-icon ${props.className}`
        } else {
          return 'svg-icon'
        }
      })
      const styleExternalIcon = computed(() => ({
        mask: `url(${props.iconClass}) no-repeat 50% 50%`,
        '-webkit-mask': `url(${props.iconClass}) no-repeat 50% 50%`,
      }))

      function getSvgUrl() {
        // 请注意，这不包括子目录中的文件
        // return new URL(`../icons/svg/${props.iconClass}.svg`, import.meta.url).href
        return props.iconClass
      }

      return {
        isExternall,
        iconName,
        svgClass,
        styleExternalIcon,
        getSvgUrl,
      }
    },
  })
</script>
