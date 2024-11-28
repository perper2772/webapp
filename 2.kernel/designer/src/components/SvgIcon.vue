<template>
  <div v-if="isExternal" :style="styleExternalIcon" class="svg-external-icon svg-icon" v-on="$attrs" />
  <!-- <v-icon v-else :value="iconName" class="svg-icon" /> -->
  <img v-else :src="getSvgUrl()" alt="logo" class="svg-icon" />
  <!-- <svg v-else :class="getSvgUrl()" arig-hidden="true" v-on="$attrs">
    <use :href="getSvgUrl()" />
  </svg>
  <v-icon /> -->
</template>

<script lang="ts">
  import { defineComponent, computed } from 'vue'
  import * as utils from '../utils'
  // import { vIcon } from '@e-hit/shared--modules'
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
      const isExternal = computed(() => utils.isExternal(props.iconClass))
      const iconName = computed(() => `#icon-${props.iconClass}`)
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
        return new URL(`../icons/svg/${props.iconClass}.svg`, import.meta.url).href
      }

      return {
        isExternal,
        iconName,
        svgClass,
        styleExternalIcon,
        getSvgUrl,
      }
    },
  })
</script>
