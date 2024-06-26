<template>
  <div id="LayoutContent" @contextmenu.prevent.stop="openMenu($event)">
    <grid-layout
      :layout="state.layoutData"
      :col-num="state.layoutConfig.colNum"
      :row-height="state.layoutConfig.rowHeight"
      :is-draggable="state.layoutConfig.isDraggable"
      :is-resizable="state.layoutConfig.isResizable"
      :is-mirrored="false"
      :vertical-compact="true"
      :margin="state.layoutConfig.margin"
      :use-css-transforms="true"
    >
      <grid-item
        v-for="(item, index) in state.layoutData"
        :x="parseInt(item.x)"
        :y="parseInt(item.y)"
        :w="parseInt(item.w)"
        :h="parseInt(item.h)"
        :i="item.i"
        :key="item.i"
        dragAllowFrom=".icon-move"
        @click="handleSelect($event, item)"
        @mouseover="hoverItem($event, item)"
        @mouseleave="leaveItem($event, item)"
        @resized="resizedEvent"
        @moved="movedEvent"
        :style="{ 'border-color': theme.color }"
      >
        <div class="flex-column" style="width: 100%; height: 100%">
          <div
            class="card-title flex-row icon-move"
            :style="{ 'border-color': theme.color, width: '100%' }"
          >
            <v-icon
              :value="item.config.icon"
              :size="'14px'"
              :color="theme.color"
              :style="{ 'margin-right': '4px' }"
            />
            <span>{{ item.config.title }}</span>
          </div>
          <div style="height: calc(100% - 24px); width: 100%">
            <view-render :view-path="item.config.url" app-code="'basis--i-context'" :key="index"></view-render>
          </div>
        </div>
        <template v-if="state.hoverkey === item.i">
          <!--
            <div class="item-action-right flex-row">
              <span class="icon-move item-action" style="cursor: move;">
                  <el-icon style="color:#4ac959;"><rank /></el-icon>
              </span>
            </div>
            -->
        </template>
      </grid-item>
    </grid-layout>
    <ul
      class="contextmenu"
      v-show="state.menuConfig.visible"
      :style="{ left: state.menuConfig.left + 'px', top: state.menuConfig.top + 'px' }"
    >
      <li @click="handleRefresh()">刷新页面</li>
      <li @click="handleReset()">恢复系统设置</li>
    </ul>
  </div>
</template>

<script setup>
  import { inject, reactive, computed, onMounted, watch } from 'vue';

  import { useRouter } from 'vue-router';
  import {VIcon} from '@e-hci/shared--modules'
  import ViewRender from '../display/components/view-render.vue'
  import {func} from "@e-hci/shared--utils"
  import useTheme from '@e-hci/shared--hooks/src/use-theme';
  const { theme } = useTheme();
  const router = useRouter();

  const state = reactive({
    LOGON: null,
    pageW: 0,
    pageH: 0,
    defconfig: [],
    layout: {},
    layoutData: [],
    layoutConfig: {
      colNum: 100,
      layoutkey: 'layoutkey_1',
      margin: [5, 5],
      rowHeight: 1, // 一行高度
      colWidth: 1,
      isDraggable: true,
      isResizable: true,
    },
    hoverkey: '',
    selectItem: null,
    menuConfig: {
      visible: false,
      left: 0,
      top: 0,
    },
  });

  watch(
    () => state.menuConfig.visible,
    (newValue, oldValue) => {
      if (state.menuConfig.visible) {
        document.body.addEventListener('click', closeMenu);
      } else {
        document.body.removeEventListener('click', closeMenu);
      }
    }
  );
  const closeMenu = function ($event) {
    state.menuConfig.visible = false;
  };
  // 右键打开菜单
  const openMenu = function (e) {
    state.menuConfig.visible = true;
    var content = document.querySelector('#LayoutContent');
    state.menuConfig.left = e.clientX - content.getBoundingClientRect().left;
    state.menuConfig.top = e.clientY - content.getBoundingClientRect().top;
    e.stopPropagation();
  };
  //会刷新router-view 数据
  const handleRefresh = function () {
    router.go(0);
  };
  const handleReset = function () {
    state.layout = {};
    state.layoutData = JSON.parse(JSON.stringify(state.defconfig));
    savecfg();
  };
  const InitConfig = () => {
    return new Promise((resolve, reject) => {
      state.defconfig = [
        {
          x: 0,
          y: 98,
          w: 40,
          h: 29,
          i: 'LogonCard',
          config: {
            icon: 'el#UserFilled',
            title: '登录信息',
            type: 'vue',
            url: 'basis/i-context/src/views/index/components/logon-card.vue',
          },
          moved: false,
        },
        {
          x: 40,
          y: 111,
          w: 59,
          h: 21,
          i: 'ShortCut',
          config: {
            icon: 'el#Promotion',
            title: '快捷入口',
            type: 'vue',
            url: 'basis/i-context/src/views/index/components/short-cut.vue',
          },
          moved: false,
        },
        {
          x: 40,
          y: 0,
          w: 60,
          h: 40,
          i: 'SystemView',
          config: {
            icon: 'el#Menu',
            title: '系统视图',
            type: 'vue',
            url: 'basis/i-context/src/views/home/topicview/SystemView.vue',
          },
          moved: false,
        },
        {
          x: 0,
          y: 71,
          w: 19,
          h: 27,
          i: 'EmplView',
          config: {
            icon: 'el#Menu',
            title: '用户视图',
            type: 'vue',
            url: 'basis/i-context/src/views/home/topicview/EmplView.vue',
          },
          moved: false,
        },
        {
          x: 0,
          y: 0,
          w: 40,
          h: 71,
          i: 'DepView',
          config: {
            icon: 'el#Menu',
            title: '科室视图',
            type: 'vue',
            url: 'basis/i-context/src/views/home/topicview/DepView.vue',
          },
          moved: false,
        },
        {
          x: 19,
          y: 71,
          w: 21,
          h: 27,
          i: 'OrganizView',
          config: {
            icon: 'el#Menu',
            title: '机构视图',
            type: 'vue',
            url: 'basis/i-context/src/views/home/topicview/OrganizView.vue',
          },
          moved: false,
        },
        {
          x: 40,
          y: 40,
          w: 60,
          h: 71,
          i: 'OperationView',
          config: {
            icon: 'el#Menu',
            title: '运营视图',
            type: 'vue',
            url: 'basis/i-context/src/views/home/topicview/OperationView.vue',
          },
          moved: false,
        },
      ];
      resolve();
    });
  };
  // 定义初始组件
  let AsyncCom = reactive({});
  //初始化全局配置
  const Initializer = function () {
    state.LOGON = func.GET_LOGON();
    const layout = window.localStorage.getItem(
      'homelayout_' + state.LOGON['USER.ID'] + '_' + state.LOGON['ROLE.ID']
    );
    if (layout) {
      state.layout = JSON.parse(layout);
    }
    var page = document.querySelector('#LayoutContent');
    if (page) {
      state.pageW = page.offsetWidth;
      state.pageH = page.offsetHeight;
    }
    Promise.resolve()
      .then((res) => {
        //取配置数据
        return InitConfig();
      })
      .then(() => {
        //缓存的配置
        let layoutData = [],
          h = 0,
          defAry = JSON.parse(JSON.stringify(state.defconfig));
        if (state.layout && JSON.stringify(state.layout) != '{}') {
          for (let i in defAry) {
            if (state.layout[defAry[i].i]) {
              let item = { ...defAry[i], ...state.layout[defAry[i].i] };
              layoutData.push(item);
              if (item.h > h) {
                h = item.h;
              }
            } else {
              let item = { ...defAry[i] };
              item.h = h;
              layoutData.push(item);
            }
          }
        } else {
          layoutData = defAry;
        }
        state.layoutData = layoutData;
      });
  };
  const CalWidth = function (w) {
    const colWidth =
      (state.pageW - state.layoutConfig.margin[0] * (state.layoutConfig.colNum + 1)) /
      state.layoutConfig.colNum;
    const width = Math.round(colWidth * w + Math.max(0, w - 1) * state.layoutConfig.margin[0]);
    return width;
  };
  const CalHeight = function (h) {
    const height = Math.round(
      state.layoutConfig.rowHeight * h + Math.max(0, h - 1) * state.layoutConfig.margin[1]
    );
    return height;
  };

  const handleSelect = function (event, item) {
    state.selectItem = item;
  };
  const hoverItem = function (event, item) {
    state.hoverkey = item.i;
  };
  const leaveItem = function (event, item) {
    state.hoverkey = '';
  };
  //保存配置数据
  const savecfg = function () {
    //console.log(JSON.stringify(state.layoutData))

    let homelayout = {};
    for (let i in state.layoutData) {
      const item = state.layoutData[i];
      homelayout[item.i] = { x: item.x, y: item.y, w: item.w, h: item.h, i: item.i };
    }
    state.layout = homelayout;
    //本地缓存
    window.localStorage.setItem(
      'homelayout_' + state.LOGON['USER.ID'] + '_' + state.LOGON['ROLE.ID'],
      JSON.stringify(state.layout)
    );
  };

  const resizedEvent = function (i, newH, newW, newHPx, newWPx) {
    //console.log("大小改变完了",i, newH, newW, newHPx, newWPx);
    //console.log(JSON.stringify(_this.layoutData))
    savecfg();
  };
  const movedEvent = function (i, newX, newY) {
    //console.log("移动结束了", i, newX, newY);
    //console.log(JSON.stringify(_this.layoutData))
    savecfg();
  };

  onMounted(() => {
    Initializer();
  });
</script>

<style lang="scss" scoped>
  #LayoutContent {
    position: relative;
    //background-color: #FAFCFF;
    width: 100%;
    height: 100%;
  }

  .vue-grid-item {
    //background: aquamarine;
    z-index: 9;
    border: 0.5px solid #409eff;
    background-color: #fff;
    //border-radius:4px;
  }

  .vue-grid-layout {
    margin-bottom: 20px;
  }

  :deep(.vue-grid-item > .vue-resizable-handle) {
    position: absolute;
    width: 20px;
    height: 20px;
    bottom: 0;
    right: 0;
    background-image: url('data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/PjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+PHN2ZyB0PSIxNjM5MDI5MzY1MjY1IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjQ5NjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjxkZWZzPjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+PC9zdHlsZT48L2RlZnM+PHBhdGggZD0iTTkzOC42NjY2NjcgOTM4LjY2NjY2NyA4NTMuMzMzMzMzIDkzOC42NjY2NjcgODUzLjMzMzMzMyA4NTMuMzMzMzMzIDkzOC42NjY2NjcgODUzLjMzMzMzMyA5MzguNjY2NjY3IDkzOC42NjY2NjdNOTM4LjY2NjY2NyA3NjggODUzLjMzMzMzMyA3NjggODUzLjMzMzMzMyA2ODIuNjY2NjY3IDkzOC42NjY2NjcgNjgyLjY2NjY2NyA5MzguNjY2NjY3IDc2OE03NjggOTM4LjY2NjY2NyA2ODIuNjY2NjY3IDkzOC42NjY2NjcgNjgyLjY2NjY2NyA4NTMuMzMzMzMzIDc2OCA4NTMuMzMzMzMzIDc2OCA5MzguNjY2NjY3TTc2OCA3NjggNjgyLjY2NjY2NyA3NjggNjgyLjY2NjY2NyA2ODIuNjY2NjY3IDc2OCA2ODIuNjY2NjY3IDc2OCA3NjhNNTk3LjMzMzMzMyA5MzguNjY2NjY3IDUxMiA5MzguNjY2NjY3IDUxMiA4NTMuMzMzMzMzIDU5Ny4zMzMzMzMgODUzLjMzMzMzMyA1OTcuMzMzMzMzIDkzOC42NjY2NjdNOTM4LjY2NjY2NyA1OTcuMzMzMzMzIDg1My4zMzMzMzMgNTk3LjMzMzMzMyA4NTMuMzMzMzMzIDUxMiA5MzguNjY2NjY3IDUxMiA5MzguNjY2NjY3IDU5Ny4zMzMzMzNaIiBwLWlkPSI0OTYzIiBmaWxsPSIjNDA5RUZGIj48L3BhdGg+PC9zdmc+');
    //background: url("data:image/svg+xml;base64,PHN2ZyBzdHlsZT0iYmFja2dyb3VuZC1jb2xvcjojZmZmZmZmMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjYiIGhlaWdodD0iNiI+PHBhdGggZD0iTTYgNkgwVjQuMmg0LjJWMEg2djZ6IiBvcGFjaXR5PSIuMzAyIi8+PC9zdmc+");
    background-position-x: 0%;
    background-position-y: 0%;
    background-repeat: repeat;
    background-origin: padding-box;
    background-position: 100% 100%;
    padding: 0 0px 0px 0;
    background-repeat: no-repeat;
    background-origin: content-box;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    cursor: se-resize;
    // background: url("data:image/svg+xml;base64,PHN2ZyBzdHlsZT0iYmFja2dyb3VuZC1jb2xvcjojZmZmZmZmMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjYiIGhlaWdodD0iNiI+PHBhdGggZD0iTTYgNkgwVjQuMmg0LjJWMEg2djZ6IiBvcGFjaXR5PSIuMzAyIi8+PC9zdmc+"), linear-gradient(#f00,#f00);
  }

  :deep(.vue-grid-placeholder) {
    background-color: #409eff;
  }

  .layout-Box {
    width: 100%;
    height: 100%;
    padding: 1px;
    overflow: hidden;
  }

  .item-action-left {
    position: absolute;
    left: 0;
    top: -8px;
    z-index: 10;
    justify-content: flex-start;
    align-items: flex-start;
  }

  .item-action-right {
    /*border: 1px solid #dcdfe6;*/
    position: fixed;
    right: 14px;
    bottom: 0px;
    z-index: 9999;
    justify-content: center;
    align-items: center;
  }

  .item-action {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    width: 24px;
    font-size: 14px;
    cursor: pointer;
  }

  .contextmenu {
    position: absolute;
    margin: 0;
    background: #f3f6fb;
    z-index: 100;
    list-style-type: none;
    padding: 5px 0;
    //border-radius: 4px;
    font-size: 12px;
    color: #333;
    box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);
  }

  .contextmenu > li {
    margin: 0;
    padding: 5px;
    cursor: pointer;

    &:hover {
      background: rgb(6, 239, 25);
    }
  }

  .card-title {
    height: 24px;
    font-size: 12px;
    border-bottom: 0.5px solid #409eff;
    justify-content: flex-start;
    align-items: center;
    padding: 4px;
  }
</style>
