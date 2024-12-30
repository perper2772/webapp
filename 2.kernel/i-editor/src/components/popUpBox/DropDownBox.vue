<template>
  <div class="DropDownBox" :style="props.style">
    <div v-for="(item, index) in state.data" :key="index" @click="handleClick(item)">
      <template> </template>
      <p v-if="props.label">{{ item[props.label] }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { emit } from 'process'
  import { ref, reactive, defineProps, watch } from 'vue'
  const props = defineProps({
    data: {
      type: Array,
      default: '',
    },
    label: {
      type: String,
      default: '',
    },
    value: {
      type: String,
      default: '',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    width: {
      type: String,
      default: '100%',
    },
    style: {
      type: Object,
      default: () => {
        return {}
      },
    },
  })
  const state = reactive({
    data: [] as any,
  })

  watch(props.data, (newVal, oldVal) => {
    state.data = newVal
  })
  // watch(props.width, (newVal, oldVal) => {
  //   props.style.width = newVal;
  // });

  const handleClick = (item: any) => {
    console.log(item)
  }
</script>

<style scoped lang="scss">
  .DropDownBox {
  }
</style>
