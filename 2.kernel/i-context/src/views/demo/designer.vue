<template>
  <div class="content flex-column" style="width: 100%; height: 100%">
    <adaptor v-model="state.data" render-type="D" z-index="9"> </adaptor>
  </div>
</template>

<script setup>
  import { reactive, onMounted } from 'vue'

  import { func } from '@e-hit/shared--utils'
  import { useRouter, useRoute } from 'vue-router'
  import { VIcon } from '@e-hit/shared--modules'
  import adaptor from './adaptor.vue'

  import { useTheme } from '@e-hit/shared--hooks'
  const { theme } = useTheme()
  const router = useRouter()
  const route = useRoute()
  const state = reactive({
    data: [
      /*{
            id: "v_1",
            type: "item",// gird item  
            valid:'Y',
            coord:{ x: 0,y:0,w:50,h:50 },
            style:{zIndex:9},
			module:{
                type:'url',// component url
				path:"https://hao.360.com",
			},
            data: []
        },*/
      {
        id: 'v_1',
        component: 'drawpanel', // drawpanel tabpanel singlepanel
        valid: 'Y',
        coord: { x: 0, y: 0, w: 80, h: 100 },
        style: {},
        module: {},
        data: [
          {
            id: 'v_2_1',
            component: 'singlepanel', // drawpanel tabpanel singlepanel
            valid: 'Y',
            coord: { x: 0, y: 0, w: 40, h: 20 },
            style: {},
            module: {},
            data: [],
          },
          {
            id: 'v_2_2',
            component: 'tabpanel', // drawpanel tabpanel singlepanel
            valid: 'Y',
            coord: { x: 0, y: 20, w: 40, h: 20 },
            style: {},
            module: {},
            data: [],
          },
        ],
      },
    ],
  })
</script>
