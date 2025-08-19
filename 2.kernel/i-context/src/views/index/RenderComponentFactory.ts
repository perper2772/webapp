// RenderComponentFactory.ts
import { defineComponent, h, resolveComponent, Component, PropType, VNode, KeepAlive } from 'vue'

export function createRenderComponent(componentDisplayName: string) {
  return defineComponent({
    name: `Render_${componentDisplayName}`,
    props: {
      is: {
        type: [String, Object] as PropType<string | Component>,
        required: true,
      },
      componentProps: {
        type: Object as PropType<Record<string, any>>,
        default: () => ({}),
      },
      modelValue: {
        type: null,
        default: undefined,
      },
      models: {
        type: Object as PropType<Record<string, any>>,
        default: () => ({}),
      },
      slots: {
        type: Object as PropType<Record<string, () => VNode[]>>,
        default: () => ({}),
      },
      cache: {
        type: Boolean,
        default: false,
      },
      cacheKey: {
        type: String,
        default: () => `key_${Math.random().toString(36).slice(2)}`,
      },
    },
    emits: ['update:modelValue', 'update'],
    setup(props, { emit }) {
      const component = typeof props.is === 'string' ? resolveComponent(props.is) : props.is

      const listeners: Record<string, any> = {
        modelValue: props.modelValue,
        'onUpdate:modelValue': (val: any) => emit('update:modelValue', val),
      }

      for (const [key, val] of Object.entries(props.models)) {
        listeners[key] = val
        listeners[`onUpdate:${key}`] = (newVal: any) => {
          emit('update', { key, value: newVal })
        }
      }

      const vnode = h(component, { key: props.cacheKey, ...props.componentProps, ...listeners }, props.slots)

      return () => (props.cache ? h(KeepAlive, null, () => vnode) : () => vnode)
    },
  })
}
