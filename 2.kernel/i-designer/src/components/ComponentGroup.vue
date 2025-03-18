<template>
  <div class="widget-title">
    {{ title }}
  </div>
  <Draggable
    tag="ul"
    item-key="type"
    :group="{ name: 'form-design', pull: 'clone', put: false }"
    :clone="cloneWidget"
    :sort="false"
    :list="list"
  >
    <template #item="{ element }">
      <li v-if="fields.includes(element.type)" class="widget-item">
        <i :class="'custom:' + element.type" />
        <span>{{ element.label }}</span>
      </li>
    </template>
  </Draggable>
</template>
<script lang="ts" setup>
  import Draggable from 'vuedraggable'
  import { cloneDeep } from 'lodash-es'
  import { guid } from '@e-hit/shared--utils'

  defineProps<{ fields: any[]; title: string; list: any[] }>()
</script>

<script lang="ts">
  export function cloneWidget(params: any) {
    const key = guid(8)
    params = cloneDeep({
      ...params,
      key,
      model: `${params.type}_${key}`,
    })
    if (params.type === 'grid') {
      params.columns.forEach((i: any) => {
        i.list = i.list.map(cloneWidget)
      })
    }
    return params
  }
</script>
