import { reactive, defineAsyncComponent, markRaw, onMounted, onBeforeUnmount } from 'vue'

//.

export default function useApp() {
  const { VITE_APP_CODE } = import.meta.env

  console.log(`output->VITE_APP_CODE111111`, VITE_APP_CODE)
  const state = reactive({
    modules: {},
    path: null,
    component: null,
    visited: {},
  })

  // 监听函数
  function dataListener(data) {
    console.log('来自主应用的数据', data)
    if (data && data.key) {
      switch (data.key) {
        case 'SET_NAV_PATH':
          SET_NAV_PATH(data.value)
          break
        case 'SET_GLOBALSTORE':
          if (Object.keys(data.value).length !== 0) {
            SET_GLOBALSTORE(data.value)
          }
          break
        default:
          console.log(data)
          break
      }
    }
  }

  const SET_NAV_PATH = function (path) {
    if (path.indexOf('/views/') != '-1') {
      path = './views/' + path.split('/views/')[1]
    } else {
      path = './views/' + path
    }
    state.path = path

    console.log(`outstate.modulesput->`, state.modules)
    if (state.modules[path]) {
      //已访问缓存
      // if (!state.visited[path]) {
      state.modules[path]().then((mod) => {
        const component = markRaw(defineAsyncComponent(() => Promise.resolve(mod.default)))
        state.visited[path] = component
      })
      // } else {
      //   console.log('已访问缓存', state.visited)
      //   console.log('已访问缓存', state.visited[path])
      // }
    }
  }

  const SET_GLOBALSTORE = function (global) {
    GlobalStore.SET_GLOBAL(ref(global))
  }

  onMounted(() => {
    console.log('--onMounted----', document.getElementsByTagName('body'))
  })

  return {
    state,
    dataListener,
  }
}
