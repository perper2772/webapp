<template>
  <div class="border-container">
    <el-tabs
      v-model="module.options.activeName"
      :type="module.options.type"
      :style="{
        width: module.options.width,
        height: module.options.height,
      }"
      :editable="module.options.editable"
      :tabPosition="module.options.tabPosition"
      @edit="handleTabsEdit"
    >
      <el-tab-pane v-for="column in module.options.columns" :key="column.name" :label="column.title" :name="column.name">
        <nested-draggable
          class="tab-content"
          style="min-height: 200px"
          item-key="key"
          ghost-class="ghost"
          handle=".drag-widget"
          :animation="600"
          :group="{ name: 'form-design' }"
          :no-transition-on-drag="true"
          :list="column.list"
        >
          <template #item="{ element, index }">
            <template v-if="element.type === 'grid'">
              <el-row
                class="widget-col widget-view"
                type="flex"
                :key="element.key"
                :gutter="element.options.gutter ?? 0"
                :justify="element.options.justify"
                :align="element.options.align"
                @click.stop="handleItemClick(element)"
              >
                <el-col v-for="(col, colIndex) of element.columns" :key="colIndex" :span="col.span ?? 0">
                  <nestedDraggable
                    class="widget-col-list"
                    item-key="key"
                    ghostClass="ghost"
                    handle=".drag-widget"
                    :animation="200"
                    :group="{ name: 'form-design' }"
                    :no-transition-on-drag="true"
                    :list="col.list"
                  >
                    <template #item="{ element, index }">
                      <transition-group name="fade" tag="div">
                        <widgetFormItem
                          :key="element.key"
                          :element="element"
                          :model="model"
                          :selectWidget="widgetFormSelect"
                          @click.stop="handleItemClick(element)"
                          @delete="handleDeleteClick(index, col.list)"
                        />
                      </transition-group>
                    </template>
                  </nestedDraggable>
                </el-col>
                <div class="widget-view-action widget-col-action" v-if="widgetFormSelect?.key === element.key">
                  <SvgIcon iconClass="delete" @click.stop="handleDeleteClick(index, column.list)" />
                </div>

                <div class="widget-view-drag widget-col-drag" v-if="widgetFormSelect?.key === element.key">
                  <SvgIcon iconClass="Rank" className="drag-widget" />
                </div>
              </el-row>
            </template>
            <template v-else>
              <widgetFormItem
                :key="element.key"
                :selectWidget="widgetFormSelect"
                :model="model"
                :element="element"
                @click.stop="handleItemClick(element)"
                @delete="handleDeleteClick(index, column.list)"
              />
            </template>
          </template>
        </nested-draggable>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
  import { ref, computed, defineComponent, getCurrentInstance, inject, onMounted, watch } from 'vue'
  import { ElTabs, ElTabPane } from 'element-plus'
  import NestedDraggable from '../components/nestedDraggable.vue'
  import WidgetFormItem from '../design/widgetFormItem.vue'
  import SvgIcon from '../components/SvgIcon.vue'

  const props = defineProps({
    module: {
      type: Object,
      default: null,
    },
    model: {
      type: Object,
    },
  })

  const emit = defineEmits(['item-click', 'delete'])
  const widgetFormSelect = inject('widgetFormSelect', {})
  const setSelectWidget = inject('setSelectWidget', () => {})
  const activeName = ref('')

  const handleItemClick = (element) => {
    setSelectWidget(element)
  }
  const handleDeleteClick = (index, list) => {
    console.log(`output->index, list`, index, list)
    list.splice(index, 1)
  }

  // 初始化活动标签
  const initActiveName = () => {
    if (props.module.options.columns && props.module.options.columns.length > 0) {
      activeName.value = props.module.options.columns[0].name
    }
  }

  // 标签页编辑处理
  const handleTabsEdit = (targetName, action) => {
    if (action === 'add') {
      const newTabName = `tab-${Date.now()}`
      props.module.options.columns.push({
        name: newTabName,
        title: `新标签页 ${props.module.options.columns.length + 1}`,
        list: [],
      })
      activeName.value = newTabName
    } else if (action === 'remove') {
      const tabs = props.module.options.columns
      const targetIndex = tabs.findIndex((tab) => tab.name === targetName)

      if (targetIndex === -1) return

      // 自动选择下一个激活标签
      if (activeName.value === targetName) {
        const nextTab = tabs[targetIndex + 1] || tabs[targetIndex - 1]
        activeName.value = nextTab?.name || ''
      }

      // 删除标签页
      tabs.splice(targetIndex, 1)

      // 确保至少保留一个标签页
      if (tabs.length === 0) {
        props.module.options.columns.push({
          name: 'default-tab',
          title: '默认标签',
          list: [],
        })
        activeName.value = 'default-tab'
      }
    }
  }

  watch(
    () => props.module.options.columns,
    () => {
      initActiveName()
    },
    { immediate: true, deep: true }
  )

  watch(activeName, (newVal) => {
    if (!newVal && props.module.options.columns.length > 0) {
      activeName.value = props.module.options.columns[0].name
    }
  })
</script>

<style scoped>
  .border-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 12px;
    background: #fff;
  }

  .tab-content {
    flex: 1;
    width: 100%;
    overflow: auto;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    padding: 8px;
  }
  :deep(.el-tabs__header) {
    margin: 0;
  }
</style>
