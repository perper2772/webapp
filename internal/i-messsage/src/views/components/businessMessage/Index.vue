<template>
  <VWindow v-model="dialogVisible" modal init-width="1200px" init-height="630px" :loading="loading" ref="VWind">
    <template #head>
      <div>{{ title }}</div>
    </template>
    <v-main>
      <template #default>
        <div class="business-content">
          <!-- 左侧 -->
          <div class="left">
            <Left @select="handleSelect" />
          </div>
          <!-- 右侧 -->
          <div class="right">
            <Right v-model="formModal" v-if="formModal" :selected-item="selectedItem" />
          </div>
        </div>
      </template>
    </v-main>
  </VWindow>
</template>
<script setup lang="ts">
  import { reactive, computed, Ref, ref, onMounted } from 'vue'
  import { func } from '@e-hit/shared--utils'
  import Left from './Left.vue'
  import Right from './Right.vue'
  const props: any = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    rowData: null,
    docTempType: null,
    handleType: null,
  })
  const formModal = ref<boolean>(false)
  const emits = defineEmits(['update:modelValue', 'getPage'])
  const loading = ref<boolean>(false)
  const title: any = ref('业务消息列表')
  const selectedItem: any = ref(null)
  //计算属性
  const dialogVisible = computed({
    get: (): void => props.modelValue,
    set: (val): void => {
      emits('update:modelValue', val)
    },
  })

  const handleSelect = (row: any): void => {
    formModal.value = true
    selectedItem.value = row // 接收左侧传来的数据
    console.log('selectedItem', selectedItem.value)
  }
  onMounted((): void => {})
</script>

<style lang="scss" scoped>
  .business-content {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    .left {
      width: 470px;
      height: 100%;
      margin-right: 5px;
      border: 1px solid #eaecef;
      padding: 5px;
    }
    .right {
      flex: 1;
      width: 0;
      border: 1px solid #eaecef;
      padding: 5px;
    }
  }
</style>
