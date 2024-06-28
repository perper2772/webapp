<template>
    <div class="flex-row tabs-view-container">
      <v-scroll-pane class="tabs-view-wrapper" ref="scrollPane">
        <template v-for="tab in Array.from(visitedViews)" :key="tab.path">
          <router-link
            ref="tabs"
            class="flex-row tabs-view-item"
            :class="isActive(tab) ? 'active' : ''"
            :style="calStyle(tab)"
            :to="{ path: tab.path, query: tab.meta.query }"
            @contextmenu.prevent="openMenu(tab, $event)"
            @mouseover="hovertab($event,tab)"
            @mouseleave="leavetab($event,tab)"
          >
            <span class="flex-row tabs-view-item-icon">
              <v-icon :value="tab.meta.icon" size="12px" :color="calIconColor(tab)"/>
            </span>
            <span class="flex-row tabs-view-item-label">
              {{ tab.meta.title }}
            </span>
            <span class="flex-row tabs-view-item-action">
              <v-icon :value="'el#close'" size="12px" 
                v-if="tab.meta.canclose == true && state.Curtab && state.Curtab.path===tab.path"
                @click.prevent.stop="closeSelectedtab(tab) "/>
                <!--
              <el-icon
                style="font-size: 12px"
                v-if="tab.meta.canclose == true && state.Curtab && state.Curtab.path===tab.path"
                @click.prevent.stop="closeSelectedtab(tab) "
              >
                <close />
              </el-icon>
              -->
            </span>
          </router-link>
        </template>
      </v-scroll-pane>
     
      <ul
        class="contextmenu"
        v-show="state.visible"
        :style="{ left: state.left + 'px', top: state.top + 'px' }"
      >
        <li @click="closeSelectedtab(state.selectedtab)">关闭</li>
        <li @click="closeOtherstabs">关闭其它</li>
        <li @click="closeAlltabs">关闭所有</li>
      </ul>
    </div>
  </template>
  
  <script setup>
    import {
      inject,
      ref,
      toRefs,
      reactive,
      defineComponent,
      defineEmits,
      getCurrentInstance,
      computed,
      onBeforeMount, // 在组件挂载之前执行的函数
      onMounted,
      onBeforeUpdate, // 在组件修改之前执行的函数
      onUpdated,
      onBeforeUnmount, // 在组件卸载之前执行的函数
      onUnmounted,
      watch,
      nextTick
    } from 'vue';
    import { useRouter,useRoute } from 'vue-router';
    import {VScrollPane,VIcon} from '@e-hci/shared--modules'
    import {useViewStore} from '@e-hci/shared--stores'
    import useTheme from "@e-hci/shared--hooks/src/use-theme";
    const {theme} =useTheme();
    const router = useRouter();
    const curRoute = useRoute();
    const state = reactive({
      visible: false,
      top: 0,
      left: 0,
      selectedtab: {},
      Curtab:null
    });
    const visitedViews = computed(() => {
      const ViewStore = useViewStore();
      return ViewStore.GET_TAB_VIEWS();
    });
    
    const scrollPane = ref(null);
    const tabs = ref([]);
  
  const hovertab = function ($event,tab) {
    state.Curtab=tab;
  }
  const leavetab = function ($event,tab) {
    state.Curtab=null;
  }
  const calStyle=(tab)=>{
      let style=""
      if(isActive(tab)){
        style="color:#fff;background:"+theme.value.color+";"
      }else{
        if(state.Curtab && tab.path==state.Curtab.path){
          style="color:"+theme.value.color+";border-color:"+theme.value.color+";"
        }
      }
      return style;
  }
  const calIconColor=(tab)=>{
    let color="#000"
    if(isActive(tab)){
      color="#fff"
    }else{
        if(state.Curtab && tab.path==state.Curtab.path){
          color=theme.value.color
        }
    }
    return color;
  }
  
  
    const generateRoute = function () {
      if (curRoute.name) {
        return curRoute;
      }
      return false;
    };
    const isActive = function (route) {
      return route.path === curRoute.path;
    };
    const addViewtabs = function () {
      const route = generateRoute();
      if (!route || route.name == 'index' || route.name == 'login') {
        return false;
      }
    };
    const moveToCurrenttab = function () {
      nextTick(() => {
        const tabAry = tabs.value;
        for (const tab of tabAry) {
          if (tab.to.path === curRoute.path) {
            scrollPane.value.moveToTarget(tab.$el);
            break;
          }
        }
      });
    };
    const closeSelectedtab = function (view) {
      const ViewStore = useViewStore();
      ViewStore.DEL_TAB_VIEWS(view).then((views) => {
        if (isActive(view)) {
          const latestView = views.slice(-1)[0];
          if (latestView) {
            let query = {};
            if (latestView.meta.query) {
              query = latestView.meta.query;
            }
            router.push({
              path: latestView.path,
              query: query,
            });
          } else {
            router.push('/index');
          }
        }
      });
    };
    const closeOtherstabs = function () {
      const ViewStore = useViewStore();
      router.push(state.selectedtab.path);
      ViewStore.DEL_OTHERS_VIEWS(state.selectedtab).then(() => {
        moveToCurrenttab();
      });
    };
    const closeAlltabs = function () {
      const ViewStore = useViewStore();
      ViewStore.DEL_ALL_VIEWS();
      router.push('/');
    };
    const openMenu = function (tab, e) {
      state.visible = true;
      state.selectedtab = tab;
      state.left = e.clientX;
      state.top = e.clientY;
    };
    const closeMenu = function () {
      state.visible = false;
    };

    watch(
        () => router.currentRoute.value.path,
        (toPath) => {
            addViewtabs();
            moveToCurrenttab();
        },
        { immediate: true, deep: true }
    );

    watch(
      () => state.visible,
      (val, old) => {
        if (val) {
          document.body.addEventListener('click', closeMenu);
        } else {
          document.body.removeEventListener('click', closeMenu);
        }
      }
    );
  </script>
  <style scoped src="../../../styles/index.scss" lang="scss"></style>
  <style rel="stylesheet/scss" lang="scss" scoped>
   
    .tabs-view-container {
      width: 100%;
      z-index: 99;
      flex-wrap: nowrap;
      justify-content: space-between;
      align-items: center;
      //background: rgba(255, 255, 255, 0.8);
      //border-bottom: 1px solid #d8dce5;
      //box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.12), 0 0 3px 0 rgba(0, 0, 0, 0.04);
      height: 34px;
      .tabs-view-wrapper {
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        height: 100%;
        .tabs-view-item {
          position: relative;
          flex-wrap: nowrap;
          justify-content: flex-start;
          align-items: center;
          height: 26px;
          border: 1px solid #d8dce5;
          color: #495060;
          background: rgba(255, 255, 255, 0.8);
          padding-left:4px;
          padding-right:4px;
          font-size: 12px;
          margin-left: 4px;
          border-radius: 3px;
          /*
          &.active {
            background-color: #409eff; //#409EFF #7460ee
            color: #fff;
            border-color: #409eff; //#42b983
            &::before {
              content: '';
              background: #fff;
              display: inline-block;
              width: 8px;
              height: 8px;
              border-radius: 50%;
              margin-right: 2px;
            }
          };
          */
          .tabs-view-item-icon{
            display: inline-block;
          }
          .tabs-view-item-label{
            display: inline-block;
            margin-left: 2px;
          };
          .tabs-view-item-action{
            display: inline-block;
            margin-left: 2px;
            width: 12px;
            &:hover {
              display: inline-block;
              color: red;
            }
          }
        }
      }
      .contextmenu {
        margin: 0;
        background: #fff;
        z-index: 9999;
        position: absolute;
        list-style-type: none;
        padding: 5px 0;
        border-radius: 4px;
        font-size: 12px;
        font-weight: 400;
        color: #333;
        box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);
        li {
          margin: 0;
          padding: 7px 16px;
          cursor: pointer;
          &:hover {
            background: #eee;
          }
        }
      }
    }
    a:focus,
  a:active {
    outline: none;
  }
  
  a,
  a:focus,
  a:hover {
    cursor: pointer;
    color: inherit;
    text-decoration: none;
  }
  </style>
  