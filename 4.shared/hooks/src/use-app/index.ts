import { reactive, defineAsyncComponent, markRaw, onMounted, onBeforeUnmount } from 'vue'

//.

export default function useApp() {
  const { VITE_APP_CODE } = import.meta.env

  const state = reactive({
    modules: {},
    path: null,
    component: null,
    visited: {},
  })

  if (window.microApp) {
    const data = window?.microApp.getData()
    // console.log(`output->data`,data)
    // console.log('state.rendata', window?.microApp.getData())
  }

  // 监听函数
  function dataListener(data) {
    // console.log('来自主应用的数据', data)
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
          console.log('dataListener => default', data)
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

    if (state.modules[path]) {
      //已访问缓存
      // if (!state.visited[path]) {
      state.modules[path]().then((mod) => {
        const component = markRaw(mod.default)
        state.visited[path] = component
      })
      // } else {
      //   console.log('已访问缓存', state.visited)
      //   console.log('已访问缓存', state.visited[path])
      // }
    }
  }

  const SET_GLOBALSTORE = function (global) {
    // GlobalStore.SET_GLOBAL(ref(global))
  }

  onMounted(() => {})

  return {
    state,
    dataListener,
  }
}
