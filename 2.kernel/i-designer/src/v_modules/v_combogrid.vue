<template>
  <div class="v_combogrid_header_slot" v-if="module.options.slotHeader && mode === 'design'">
    <nestedDraggable
      class="widget-col-item"
      item-key="key"
      ghostClass="ghost"
      handle=".drag-widget"
      :animation="200"
      :group="{ name: 'form-design' }"
      @add="handleMoveAdd($event)"
      :list="module.options.elements"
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
                      :selectWidget="widgetFormSelect"
                      @click.stop="handleItemClick(element)"
                      @delete="handleDeleteClick(index, col.list)"
                    />
                  </transition-group>
                </template>
              </nestedDraggable>
            </el-col>
            <div class="widget-view-action widget-col-action" v-if="widgetFormSelect?.key === element.key">
              <SvgIcon iconClass="delete" @click.stop="handleDeleteClick(index, module.options.elements)" />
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
            :element="element"
            @click.stop="handleItemClick(element)"
            @delete="handleDeleteClick(index, module.options.elements)"
          />
        </template>
      </template>
    </nestedDraggable>
  </div>
  <template v-if="module.options.remoteFunc">
    <v-combogrid
      v-model="module.options.defaultValue"
      v-model:inputlabel="module.options.inputlabel"
      :fields="module.options.fields"
      :width="module.options.floatWidth"
      :disabled="module.options.disabled"
      :columns="module.options.columns"
      :url="requestApi"
      :requestArgs="requestArgsComputed"
      :filterCode="module.options.filterCode"
      :pagination="module.options.pagination"
      @rowDblclick="rowDblclick"
    >
      <template #search="{ query }" v-if="module.options.elements.length > 0">
        <template v-for="(element, index) in module.options.elements" :key="element.key">
          <widgetFormItem
            :selectWidget="widgetFormSelect"
            :element="element"
            @click.stop="handleItemClick(element)"
            @delete="handleDeleteClick(index, module.options.elements)"
          />
        </template>
        <template v-if="module.options.elements.length > 0">
          <el-button type="primary" @click="query">查询</el-button>
        </template>
      </template>
    </v-combogrid>
  </template>
  <template v-else>
    <v-combogrid
      v-model="module.options.defaultValue"
      v-model:inputlabel="module.options.inputlabel"
      :fields="module.options.fields"
      :width="module.options.floatWidth"
      :data="module.options.options"
      :disabled="module.options.disabled"
      :requestArgs="requestArgsComputed"
      :filterCode="module.options.filterCode"
      :columns="module.options.columns"
      :pagination="module.options.pagination"
      @rowDblclick="rowDblclick"
    >
      <template #search="{ query }" v-if="module.options.elements.length > 0">
        <template v-for="(element, index) in module.options.elements" :key="element.key">
          <widgetFormItem
            :selectWidget="widgetFormSelect"
            :element="element"
            @click.stop="handleItemClick(element)"
            @delete="handleDeleteClick(index, module.options.elements)"
          />
        </template>
        <template v-if="module.options.elements.length > 0">
          <el-button type="primary" @click="query">查询</el-button>
        </template>
      </template>
    </v-combogrid>
  </template>
</template>

<script lang="ts">
  import { computed, defineComponent, getCurrentInstance, inject, onMounted } from 'vue'
  import nestedDraggable from '../components/nestedDraggable.vue'
  import widgetFormItem from '../design/widgetFormItem.vue'
  import { guid } from '@e-hit/shared--utils'
  import draggable from 'vuedraggable'
  import SvgIcon from '../components/SvgIcon.vue'

  export default defineComponent({
    name: 'v_combogrid',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {
      nestedDraggable,
      widgetFormItem,
      draggable,
      SvgIcon,
    },
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy

      const widgetFormSelect = inject('widgetFormSelect', {})
      const mode = inject('mode', '')

      const handleItemClick = (element) => {
        setSelectWidget(element)
      }
      const handleCopyClick = (index, list) => {
        const item = list[index]
        list.splice(index, 0, { ...item, id: guid() })
      }
      const handleDeleteClick = (index, list) => {
        list.splice(index, 1)
      }

      const setSelectWidget = inject('setSelectWidget', (val) => {})

      const focus = () => {
        eval(_this.module.options.event['focus'])
      }
      const change = () => {
        eval(_this.module.options.event['change'])
      }
      const blur = () => {
        eval(_this.module.options.event['blur'])
      }

      const rowDblclick = (row, column, event, close) => {
        eval(_this.module.options.event['rowDblclick'])
      }
      const aryToObj = (ary) => {
        const resultObject = {}
        ary.forEach((item) => {
          const key = item.value.replace(/\s+/g, '')
          resultObject[key] = item.label
        })
        return resultObject
      }

      const requestArgsComputed = computed(() => {
        const result = {
          ...aryToObj(props.module.options.requestArgs),
        }
        props.module.options.elements.forEach((item) => {
          result[item.model] = item.options.defaultValue
        })

        return result
      })

      const handleMoveAdd = (event: any) => {
        console.log('流程引擎流程引擎流程引擎', event)
        if (event.item._underlying_vm_.type == 'position') {
          event.item._underlying_vm_.options.top = event.originalEvent.offsetY + 'px'
          event.item._underlying_vm_.options.left = event.originalEvent.offsetX + 'px'
        }
        const { newIndex } = event
        const key = guid()
        const list = JSON.parse(JSON.stringify(props.module.options.elements || []))

        list[newIndex] = {
          ...list[newIndex],
          key,
          model: `${list[newIndex].type}_${key}`,
          rules: [],
        }
        console.log(`eventt event`, event)
        console.log(`output->list`, key, newIndex)
        // if (list[newIndex].type === 'radio' || list[newIndex].type === 'checkbox' || list[newIndex].type === 'select') {
        //   list[newIndex] = {
        //     ...list[newIndex],
        //     options: {
        //       ...list[newIndex].options,
        //       options: list[newIndex].options.options.map((item: any) => ({
        //         ...item,
        //       })),
        //     },
        //   }
        // }

        // if (list[newIndex].type === 'grid') {
        //   list[newIndex] = {
        //     ...list[newIndex],
        //     columns: list[newIndex].columns.map((item: any) => ({ ...item })),
        //   }
        // }

        // context.emit('update:widgetForm', { ...props.widgetForm, list })
        props.module.options.elements = list
        setSelectWidget(list[newIndex])

        // context.emit('update:widgetFormSelect', list[newIndex])
      }

      const requestApi = computed(() => window.APP_GLOBAL.CONFIG.BASE_URL + props.module.options.remoteFunc)

      return {
        focus,
        change,
        blur,
        rowDblclick,
        handleMoveAdd,
        handleItemClick,
        handleDeleteClick,
        widgetFormSelect,
        mode,
        requestApi,
        requestArgsComputed,
        // ...toRefs(state),
      }
    },
  })
</script>
