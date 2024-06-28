<template>
  <div class="app-navigation flex-row">
    <div class="icon-box">
      <el-icon :style="{ color: theme.color, 'font-size': '16px' }">
        <HomeFilled />
      </el-icon>
    </div>
    <el-breadcrumb separator-icon="ArrowRight">
      <el-breadcrumb-item v-for="(item, index) in levelList" :key="item.path">
        <span v-if="index == levelList.length - 1" class="no-redirect">{{ item.MENU_NAME }}</span>
        <span v-else class="redirect" @click="targetRoute(item)">{{ item.MENU_NAME }}</span>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>

<script setup>
  import { ref, watch, reactive, onMounted, markRaw, computed } from 'vue';
  import { useViewStore } from '@e-hci/shared--stores';
  import useTheme from '@e-hci/shared--hooks/src/use-theme';
  const { theme } = useTheme();
  import { useRouter, useRoute } from 'vue-router';

  const router = useRouter();
  const curRoute = useRoute();
  const levelList = ref([]);

  const targetRoute = (route) => {
    if (route.component) {
      router.push({ path: route.path });
    }
  };
  const getBreadcrumb = () => {
    const ViewStore = useViewStore();
    const menuKV = ViewStore.GET_KV();
    let tempAry = [];
    if (menuKV[curRoute.name]) {
      tempAry.push(menuKV[curRoute.name]);
      //当前父节点
      const _pid = menuKV[curRoute.name].MENU_PID;
      //查找路径
      function fn(data, pid) {
        for (var key in menuKV) {
          if (menuKV[key].MENU_ID + '' === pid + '') {
            tempAry.push(menuKV[key]);
            fn(data, menuKV[key].MENU_PID);
          }
        }
      }
      fn(menuKV, _pid);
    }
    //console.log(tempAry)
    if (tempAry.length > 0) {
      levelList.value = tempAry.reverse();
    } else {
      //不在菜单里面的路由
      let route = {
        name: curRoute.name,
        path: curRoute.path,
        meta: {
          title: curRoute.meta.title,
          canclose: curRoute.meta.canclose,
        },
      };
      tempAry.push(route);
      levelList.value = tempAry.reverse();
    }
  };
  watch(
    () => router.currentRoute.value.path,
    (toPath) => {
      getBreadcrumb();
    },
    { immediate: true, deep: true }
  );

  onMounted(() => {
    getBreadcrumb(router);
  });
  /*
    export default {
      created() {
        this.getBreadcrumb()
      },
      data() {
        return {
          levelList: null
        }
      },
      watch: {
        $route() {
          this.getBreadcrumb()
        }
      },
      methods: {
       
      }
    }
   
     */
</script>
<style scoped src="../../../styles/index.scss" lang="scss"></style>
<style rel="stylesheet/scss" lang="scss" scoped>
  .app-navigation {
    width: 100%;
    height: 100%;
    justify-content: flex-start;
    align-items: center;
  }
  .icon-box {
    transition: all 0.5s;
    transform-origin: center center;
    margin-right: 4px;
    margin-left: 4px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
}
  .app-navigation.el-breadcrumb {
    display: inline-block;
  }
  .no-redirect {
    color: #606266;
    cursor: text;
  }
  .redirect {
    color: #303133;
    cursor: pointer;
    //font-weight: 700;
    /*font-weight:bold;*/
  }
  .breadcrumb-enter-active,
  .breadcrumb-leave-active {
    transition: all 0.5s;
  }
  /* .breadcrumb-enter,.breadcrumb-leave-to{
        opacity: 0;
        transform: translateX(20px);
    }
    .breadcrumb-enter-to,.breadcrumb-leave{
        opacity: 1;
        transform: translateX(0px);
    } */
  .breadcrumb-enter,
  .breadcrumb-leave-active {
    opacity: 0;
    transform: translateX(20px);
  }
  .breadcrumb-move {
    transition: all 0.5s;
  }
  .breadcrumb-leave-active {
    position: absolute;
  }
</style>
