<template>
  <div class="widget-form-container">
    <div v-if="!widgetForm.list" class="form-empty">从左侧拖拽来添加字段</div>
    <el-form
      label-suffix=":"
      :size="widgetForm.config.size"
      :label-position="widgetForm.config.labelPosition"
      :label-width="`${widgetForm.config.labelWidth}px`"
      :hide-required-asterisk="widgetForm.config.hideRequiredAsterisk"
    >
      <!-- <nestedDraggable
        class="widget-form-list"
        item-key="key"
        ghostClass="ghost"
        handle=".drag-widget"
        :animation="200"
        :group="{ name: 'form-design' }"
        :list="widgetForm.list"
        @add="handleMoveAdd"
        @end="positionMoveEnd"
        @start="positionMoveStart"
      >
        <template #item="{ element, index }">
          <widgetFormItem
            v-if="element.key"
            :key="element.key"
            :list="widgetForm.list"
            :element="element"
            :config="widgetForm.config"
            :selectWidget="widgetFormSelect"
            @click="handleItemClick(element)"
            @copy="handleCopyClick(index, widgetForm.list)"
            @delete="handleDeleteClick(index, widgetForm.list)"
          />
        </template>
      </nestedDraggable> -->
      <nestedDraggable
        class="widget-form-list"
        item-key="key"
        ghostClass="ghost"
        handle=".drag-widget"
        :animation="200"
        :group="{ name: 'form-design' }"
        :list="widgetForm.list"
        @add="handleMoveAdd"
        @end="positionMoveEnd"
        @start="positionMoveStart"
      >
        <template #item="{ element, index }">
          <transition-group
            name="fade"
            tag="div"
            v-if="element.type === 'position'"
            style="display: inline-block; position: absolute"
            :style="{
              width: element.options.width,
              'min-height': element.options.height,
              top: element.options.top,
              left: element.options.left,
            }"
            :gutter="element.options.gutter ?? 0"
            :justify="element.options.justify"
            :align="element.options.align"
            class="widget-col widget-view"
            :class="{ active: widgetFormSelect?.key === element.key }"
            @click="handleItemClick(element)"
          >
            <template v-for="(col, colIndex) of element.columns" :key="colIndex"
              >fffff
              <nestedDraggable
                class="widget-col-list"
                item-key="key"
                ghostClass="ghost"
                handle=".drag-widget"
                :animation="200"
                :group="{ name: 'form-design' }"
                :list="col.list"
                @add="positionMoveAdd($event, element, colIndex)"
              >
                <template #item="{ element, index }">
                  <transition-group name="fade" tag="div">
                    <widgetFormItem
                      v-if="element.key"
                      :key="element.key"
                      :element="element"
                      :list="widgetForm.list"
                      :config="widgetForm.config"
                      :selectWidget="widgetFormSelect"
                      @click.stop="handleItemClick(element)"
                      @copy="handleCopyClick(index, col.list)"
                      @delete="handleDeleteClick(index, col.list)"
                    />
                  </transition-group>
                </template>
              </nestedDraggable>
            </template>
            <div class="widget-view-action widget-col-action" v-if="widgetFormSelect?.key === element.key">
              <SvgIcon iconClass="delete" @click.stop="handleDeleteClick(index, widgetForm.list)" />
            </div>
            <div class="widget-view-drag widget-col-drag" v-if="widgetFormSelect?.key === element.key">
              <SvgIcon iconClass="Rank" className="drag-widget" />
            </div>
          </transition-group>
          <transition-group name="fade" tag="div" v-else>
            <template v-if="element.type === 'grid'">
              grid
              <el-row
                class="widget-col widget-view"
                type="flex"
                v-if="element.key"
                :key="element.key"
                :class="{ active: widgetFormSelect?.key === element.key }"
                :gutter="element.options.gutter ?? 0"
                :justify="element.options.justify"
                :align="element.options.align"
                @click="handleItemClick(element)"
              >
                <el-col v-for="(col, colIndex) of element.columns" :key="colIndex" :span="col.span ?? 0">
                  <Draggable
                    class="widget-col-list"
                    item-key="key"
                    ghostClass="ghost"
                    handle=".drag-widget"
                    :animation="200"
                    :group="{ name: 'form-design' }"
                    :no-transition-on-drag="true"
                    :list="col.list"
                    @add="handleColMoveAdd($event, element, colIndex)"
                  >
                    <template #item="{ element, index }">
                      <transition-group name="fade" tag="div">
                        <widgetFormItem
                          v-if="element.key"
                          :key="element.key"
                          :element="element"
                          :list="widgetForm.list"
                          :config="widgetForm.config"
                          :selectWidget="widgetFormSelect"
                          @click.stop="handleItemClick(element)"
                          @copy="handleCopyClick(index, col.list)"
                          @delete="handleDeleteClick(index, col.list)"
                        />
                      </transition-group>
                    </template>
                  </Draggable>
                </el-col>
                <div class="widget-view-action widget-col-action" v-if="widgetFormSelect?.key === element.key">
                  <SvgIcon iconClass="delete" @click.stop="handleDeleteClick(index, widgetForm.list)" />
                </div>

                <div class="widget-view-drag widget-col-drag" v-if="widgetFormSelect?.key === element.key">
                  <SvgIcon iconClass="Rank" className="drag-widget" />
                </div>
              </el-row>
            </template>
            <template v-else
              >ffff
              <widgetFormItem
                v-if="element.key"
                :key="element.key"
                :list="widgetForm.list"
                :element="element"
                :config="widgetForm.config"
                :selectWidget="widgetFormSelect"
                @click="handleItemClick(element)"
                @copy="handleCopyClick(index, widgetForm.list)"
                @delete="handleDeleteClick(index, widgetForm.list)"
              />
            </template>
          </transition-group>
        </template>
      </nestedDraggable>
    </el-form>
  </div>
</template>

<script lang="ts">
  import { defineComponent, nextTick, PropType } from 'vue'
  import Draggable from 'vuedraggable'
  import { v4 } from 'uuid'
  import widgetFormItem from './WidgetFormItem.vue'
  import SvgIcon from '../components/SvgIcon.vue'
  import { WidgetForm } from '../config'
  import nestedDraggable from '../components/nestedDraggable.vue'

  const handleListInsert = (key: string, list: any[], obj: any) => {
    const newList: any[] = []
    list.forEach((item) => {
      if (item.key === key) {
        newList.push(item)
        newList.push(obj)
      } else {
        if (item.columns) {
          item.columns = item.columns.map((col: any) => ({
            ...col,
            list: handleListInsert(key, col.list, obj),
          }))
        }
        newList.push(item)
      }
    })
    return newList
  }

  const handleListDelete = (key: string, list: any[]) => {
    const newList: any[] = []
    list.forEach((item) => {
      if (item.key !== key) {
        if (item.columns) {
          item.columns = item.columns.map((col: any) => ({
            ...col,
            list: handleListDelete(key, col.list),
          }))
        }
        newList.push(item)
      }
    })
    return newList
  }

  export default defineComponent({
    name: 'widgetForm',
    components: {
      SvgIcon,
      Draggable,
      widgetFormItem,
      nestedDraggable,
    },
    props: {
      widgetForm: {
        type: Object as PropType<WidgetForm>,
        required: true,
      },
      widgetFormSelect: {
        type: Object,
      },
    },
    emits: ['update:widgetForm', 'update:widgetFormSelect'],
    setup(props, context) {
      const handleItemClick = (row: any) => {
        context.emit('update:widgetFormSelect', row)
      }

      const handleCopyClick = (index: number, list: any[]) => {
        const key = v4().replaceAll('-', '')
        const oldList = JSON.parse(JSON.stringify(props.widgetForm.list))

        let copyData = {
          ...list[index],
          key,
          model: `${list[index].type}_${key}`,
          rules: list[index].rules ?? [],
        }

        if (list[index].type === 'radio' || list[index].type === 'checkbox' || list[index].type === 'select') {
          copyData = {
            ...copyData,
            options: {
              ...copyData.options,
              options: copyData.options.options.map((item: any) => ({ ...item })),
            },
          }
        }

        context.emit('update:widgetForm', {
          ...props.widgetForm,
          list: handleListInsert(list[index].key, oldList, copyData),
        })

        context.emit('update:widgetFormSelect', copyData)
      }

      const handleDeleteClick = (index: number, list: any[]) => {
        const oldList = JSON.parse(JSON.stringify(props.widgetForm.list))

        if (list.length - 1 === index) {
          if (index === 0) {
            nextTick(() => context.emit('update:widgetFormSelect', null))
          } else {
            context.emit('update:widgetFormSelect', list[index - 1])
          }
        } else {
          context.emit('update:widgetFormSelect', list[index + 1])
        }

        context.emit('update:widgetForm', {
          ...props.widgetForm,
          list: handleListDelete(list[index].key, oldList),
        })
      }

      const handleMoveAdd = (event: any) => {
        console.log('流程引擎流程引擎流程引擎', event)
        if (event.item._underlying_vm_.type == 'position') {
          event.item._underlying_vm_.options.top = event.originalEvent.offsetY + 'px'
          event.item._underlying_vm_.options.left = event.originalEvent.offsetX + 'px'
        }
        const { newIndex } = event
        const key = v4().replaceAll('-', '')
        const list = JSON.parse(JSON.stringify(props.widgetForm.list))

        list[newIndex] = {
          ...list[newIndex],
          key,
          model: `${list[newIndex].type}_${key}`,
          rules: [],
        }

        if (list[newIndex].type === 'radio' || list[newIndex].type === 'checkbox' || list[newIndex].type === 'select') {
          list[newIndex] = {
            ...list[newIndex],
            options: {
              ...list[newIndex].options,
              options: list[newIndex].options.options.map((item: any) => ({
                ...item,
              })),
            },
          }
        }

        if (list[newIndex].type === 'grid') {
          list[newIndex] = {
            ...list[newIndex],
            columns: list[newIndex].columns.map((item: any) => ({ ...item })),
          }
        }
        context.emit('update:widgetForm', { ...props.widgetForm, list })

        context.emit('update:widgetFormSelect', list[newIndex])
      }
      const positionMoveAdd = (event: any, row: any, index: string | number | symbol) => {
        console.log('position...add', event, row, index)
      }
      const positionMoveStart = (event: any) => {
        console.log('position..start', event)
      }
      const positionMoveEnd = (event: any) => {
        console.log('position..end', event)
        if (event.item._underlying_vm_.type == 'position') {
          event.item._underlying_vm_.options.top = event.originalEvent.offsetY + 'px'
          event.item._underlying_vm_.options.left = event.originalEvent.offsetX + 'px'
        }
      }
      const handleColMoveAdd = (event: any, row: any, index: string | number | symbol) => {
        const { newIndex, oldIndex, item } = event
        const list = JSON.parse(JSON.stringify(props.widgetForm.list))

        if (item.className.includes('data-grid')) {
          item.tagName === 'DIV' && list.splice(oldIndex, 0, row.columns[index].list[newIndex])
          row.columns[index].list.splice(newIndex, 1)
          return false
        }

        const key = v4().replaceAll('-', '')

        row.columns[index].list[newIndex] = {
          ...row.columns[index].list[newIndex],
          key,
          model: `${row.columns[index].list[newIndex].type}_${key}`,
          rules: [],
        }

        if (
          row.columns[index].list[newIndex].type === 'radio' ||
          row.columns[index].list[newIndex].type === 'checkbox' ||
          row.columns[index].list[newIndex].type === 'select'
        ) {
          row.columns[index].list[newIndex] = {
            ...row.columns[index].list[newIndex],
            options: {
              ...row.columns[index].list[newIndex].options,
              options: row.columns[index].list[newIndex].options.options.map((item: any) => ({ ...item })),
            },
          }
        }

        context.emit('update:widgetFormSelect', row.columns[index].list[newIndex])
      }

      return {
        handleItemClick,
        handleCopyClick,
        handleDeleteClick,
        handleMoveAdd,
        handleColMoveAdd,
        positionMoveAdd,
        positionMoveStart,
        positionMoveEnd,
      }
    },
  })
</script>
