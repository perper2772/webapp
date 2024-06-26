import { App } from 'vue';

import * as echarts from 'echarts'
import 'echarts-liquidfill'
export default function install(app: App) {
    app.config.globalProperties.$echarts = echarts;
}
