<template>
  <div class="v-menu">
    <div
      :class="['v-menu-item', { 'child-menu': !item.children && item.menuPid }, { 'parent-menu': item.children }]"
      v-for="item in state.data.filter((it) => it.menuState !== 'N')"
      :key="item.menuCode"
    >
      <div
        :class="['v-menu-title', { active: item.menuCode == state.activeId && !item.children }]"
        @click="nodeClick($event, item)"
      >
        <div class="flex-row v-menu-title-text">
          <span class="mark" v-if="!!item.menuPid && !item.children"></span>
          <v-icon :value="item.menuIcon" :size="state.fontSize" color="var(--main-theme-color)" v-else />
          <span class="menu-text">{{ item.menuName }}</span>
        </div>
        <span v-if="item.children && item.children.length" :style="{ width: state.fontSize }">
          <v-icon
            value="el#ArrowRight"
            :size="state.fontSize"
            color="var(--main-theme-color)"
            :class="{ 'negative-rotate': isOpen(item.menuCode), 'fc-theme': item.menuCode == state.activeId }"
          />
        </span>
      </div>
      <vertical-menu
        style="padding-left: 16px"
        :data="item.children"
        :active-id="state.activeId"
        :text-color="state.textColor"
        :active-color="state.activeColor"
        :iconColor="iconColor"
        :font-size="state.fontSize"
        :expand="state.expand"
        @node-click="emit('node-click', $event)"
        v-if="item.children && item.children.length"
        v-show="isOpen(item.menuCode)"
      >
      </vertical-menu>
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
  }
  .v-menu-item {
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: column;
    border-top: solid 1px #e3e8f2;
    padding: 5px 0 5px 10px;
    // margin: 3px 15px;
  }

  .child-menu {
    border: none;
    padding: 1px 10px;
    ~ .parent-menu {
      border: none;
      padding: 2px 0 2px 5px;
    }

    .v-menu-title {
      padding: 8px 10px;
      .menu-text {
        color: #516381;
      }
    }
  }

  .v-menu-title {
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    border-radius: 4px;
    padding: 10px;
    color: var(--main-theme-color);
    font-weight: bold;
    cursor: pointer;

    &:hover {
      background: var(--main-theme-color);
      .menu-text {
        color: #ffffff;
      }
      .mark {
        background: #ffffff;
      }
    }
  }

  :deep(.v-menu-title-text .iconfont) {
    font-size: 14px;
  }

  .v-menu-title-text {
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: center;
    position: relative;
    flex: 1;
    overflow: hidden;
    .menu-text {
      font-size: 14px;
      display: inline-block;
      margin-left: 6px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: var(--main-theme-color);
    }
    .mark {
      width: 5px;
      height: 5px;
      background: #516381;
      border-radius: 50%;
    }

    :deep(img) {
      width: 1.4rem;
    }
  }

  .negative-rotate {
    transform: rotate(90deg);
  }

  .active {
    background: var(--main-theme-color);
    .menu-text {
      color: #ffffff !important;
    }
    .mark {
      background: #ffffff !important;
    }
  }
  .parent-menu {
    > .v-menu-title {
      background: #ffffff !important;
      .menu-text {
        color: var(--main-theme-color) !important;
      }
    }
  }
</style>
