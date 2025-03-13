<template>
  <span @click="clickEvt" :style="{ width: module.options.width, ...styles }"
    >{{ model[module.model] }}{{ module.options.showColon ? ':' : '' }}</span
  >
</template>

<script>
  import { defineComponent, getCurrentInstance, inject, watchEffect, computed } from 'vue'
  export default defineComponent({
    name: 'v_text',
    props: {
      module: {
        type: Object,
        default: null,
      },
      model: {
        type: Object,
      },
    },
    components: {},
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy

      const formModel = inject('formModel', {})
      const $api = inject('$api', {})
      // $api.openDialogue('3MSDLAHJKBe4i4O3ME')
      const clickEvt = () => {
        if (props.module.options.event.click) {
          new Function('$api', props.module.options.event.click)($api)
        }
      }

      watchEffect(() => {
        if (props.module.options.event?.effect) {
          new Function('model', props.module.options.event.effect)(props.model)
        }
      })

      const styles = computed(() => {
        const customStyle =
          _this.module.options.style &&
          _this.module.options.style.split(';').reduce((acc, style) => {
            const [key, value] = style.split(':').map((s) => s.trim())
            if (key && value) {
              acc[key] = value
            }
            return acc
          }, {})
        return customStyle
      })
      return {
        clickEvt,
        styles,
        // ...toRefs(state),
      }
    },
  })
</script>
