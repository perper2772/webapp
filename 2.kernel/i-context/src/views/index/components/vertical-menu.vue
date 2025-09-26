<template>
  <div class="v-menu">
    <div class="v-menu-item" v-for="item in state.data.filter((it) => it.menuState !== 'N')" :key="item.menuCode">
      <div :class="['v-menu-title', {'active':item.menuCode == state.activeId}]" @click="nodeClick($event, item)">
        <div class="flex-row v-menu-title-text">
          <v-icon :value="item.menuIcon" :size="state.fontSize" color="#fff" v-if="item.children && item.children.length" />
          <span v-else class="mark"></span>
          <span class="menu-text">{{ item.menuName }}</span>
        </div>
        <span v-if="item.children && item.children.length" :style="{ width: state.fontSize }">
          <v-icon
            value="el#ArrowRight"
            :size="state.fontSize"
            color="#fff"
            :class="{ 'negative-rotate': isOpen(item.menuCode), 'fc-theme': item.menuCode == state.activeId }"
            :style="{ transition: 'transform 0.4s' }"
          />
        </span>
      </div>
      <div v-if="item.children && item.children.length" v-show="isOpen(item.menuCode)" :style="{ 'padding-left': '14px' }">
        <vertical-menu
          :data="item.children"
          :active-id="state.activeId"
          :text-color="state.textColor"
          :active-color="state.activeColor"
          :iconColor="iconColor"
          :font-size="state.fontSize"
          :expand="state.expand"
          @node-click="emit('node-click', $event)"
        >
        </vertical-menu>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { reactive, getCurrentInstance, watch, computed } from 'vue'
  import { VIcon } from '@e-hit/shared--modules'
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const props = defineProps({
    data: {
      type: Array,
      default: () => [],
    },
    activeId: {
      type: [Number, String],
      default: () => '',
    },
    textColor: {
      type: [String],
      default: () => '#000',
    },
    activeColor: {
      type: [String],
      default: () => '#7460ee',
    },
    fontSize: {
      type: String,
      default: () => '',
    },
    expand: {
      type: Array,
      default: () => [],
    },
    iconColor: {
      type: String,
      default: '',
    },
  })

  let state = reactive({
    data: props.data,
    textColor: props.textColor,
    activeId: props.activeId,
    activeColor: props.activeColor,
    fontSize: props.fontSize,
    expand: props.expand,
    hoverKey: null,
    hoverStyle: {
      background: props.activeColor,
      color: '#FFF',
    },
    leaveStyle: {
      background: 'transparent',
      color: props.textColor,
    },
  })

  watch(
    () => props,
    (newVal, oldVal) => {
      state.data = props.data
      state.textColor = props.textColor
      state.activeId = props.activeId
      state.activeColor = props.activeColor
      state.fontSize = props.fontSize
      state.expand = props.expand
    },
    { deep: true }
  )

  const isOpen = computed(() => {
    return function (id) {
      // 判断节点id在不在数组中，在则显示，不在则隐藏
      return state.expand.includes(id)
    }
  })

  const emit = defineEmits(['node-click'])

  const nodeClick = ($event, item) => {
    emit('node-click', item)
    if (item.children && item.children.length > 0) {
      let index = state.expand.indexOf(item.menuCode)
      if (index > -1) {
        // 如果当前节点id存在数组中，则删除
        state.expand.splice(index, 1)
      } else {
        // 如果当前节点id不存在数组中，则添加
        state.expand.push(item.menuCode)
      }
    }
    $event.stopPropagation()
  }
</script>
<style lang="scss" scoped>
  .v-menu {
    font-size: 14px;
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: column;
    width: 100%;
    height: 100%;
    cursor: default;
    margin-top: 2px;
  }
  .v-menu-item {
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: column;
    margin: 3px 15px;
  }

  .v-menu-title {
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    padding: 12px 12px;
    justify-content: space-between;
    align-items: center;
    border-radius: 8px;
    color: rgba(255, 255, 255, 0.8);
    font-weight: bold;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    cursor: pointer;
    &:hover {
      background: rgba(255, 255, 255, 0.05);
      transform: translateX(5px);
      .menu-text {
        color: #fff !important;
      }
    }
  }
  .active {
    color: white;
    background: linear-gradient(90deg, rgba(108, 92, 231, 0.2), transparent)!important;
    box-shadow: inset 3px 0 0 #6c5ce7;
  }

  :deep(.v-menu-title-text .iconfont) {
    font-size: 14px;
  }

  .v-menu-title-text {
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: center;
    margin-left: var(--small-padding);
    position: relative;
    flex: 1;
    overflow: hidden;
    .menu-text {
      font-size: 14px;
      display: inline-block;
      cursor: default;
      margin-left: 6px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      color: rgba(255, 255, 255, 0.8);
    }
    .mark {
      position: absolute;
      left: -10px;
      top: 50%;
      width: 5px;
      height: 5px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      transform: translateY(-50%);
    }

    :deep(img) {
      width: 1.4rem;
    }
  }

  .negative-rotate {
    transform: rotate(90deg);
  }
</style>
