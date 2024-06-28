<template>
    <div class="flex-column" style="height:100%;width:100%;" v-resize:10="resize">
        <el-scrollbar wrap-style="width:100%;height:100%;">
            
            <div class="flex-row adm-st">

                <HexagonA font-size="24" font-color="#0000FF" icon="icon5#icon5-PersonAdd" 
                    label="当日入院" :value="state.RY_NUM" unit="人" style="width:49%;height: 100%;">
                    <template #footer>
                        <v-icon  value="el#Promotion" :size="'12px'" :color="theme.color" :style="{ 'margin-left': '4px','cursor':'pointer' }" />
                    </template>
                </HexagonA>
                
                <HexagonA font-size="24" font-color="#00FF00" icon="icon5#icon5-PersonRemove" 
                    label="当日出院" :value="state.CY_NUM" unit="人" style="width:49%;height: 100%;">
                </HexagonA>
            </div>
            <div id="adm-chart"
                :style="{ 'width': '100%', 'height': '200px', 'border-bottom': '0.5px dashed ' + theme.color }">
            </div>
            <div class="flex-row st-bar" :style="{ 'height': '100px', 'border-bottom': '1px dashed ' + theme.color }">
                
                <template  v-for="(item, index) in state.CNT_Ary"> 
                    <RectangleA font-size="24" :font-color="item.color" 
                        :label="item.label" :value="item.value" :unit="item.unit"
                        :style="{'width':'23%','height': '100%'}">
                    </RectangleA>
                </template>

            </div>
        </el-scrollbar>
    </div>
</template>
    
<script setup>
import {
    reactive,  nextTick,
    onBeforeMount,// 在组件挂载之前执行的函数
    onMounted,
    getCurrentInstance,
    onBeforeUpdate,// 在组件修改之前执行的函数
    onUpdated,
} from 'vue'
const { proxy } = getCurrentInstance();
const _this = proxy;
import useTheme from "@e-hci/shared--hooks/src/use-theme";
const {theme} =useTheme();

import {HexagonA,RectangleA,VIcon} from '@e-hci/shared--modules'

const props = defineProps({
})
// 定义局部自定义指令，这里是在 setup 标签下编写，指令名称以 v 开头，无需额外注册逻辑

let myChartAry = {}
const state = reactive({
    RY_NUM: '1024',
    CY_NUM: '1024',
    TimeRange: [
        ['02:00', '5', '0'],
        ['04:00', '10', '5'],
        ['06:00', '12', '8'],
        ['08:00', '20', '3'],
        ['10:00', '30', '60'],
        ['12:00', '35', '20'],
        ['14:00', '40', '15'],
        ['16:00', '20', '3'],
        ['18:00', '10', '2'],
        ['20:00', '5', '1'],
        ['22:00', '2', '1'],
        ['24:00', '0', '1']
    ],
    CNT_Ary: [
        { label: '平均住院日', value: '6.45',unit:'天', color: 'rgb(64, 158, 255)' },
        { label: '次均费用', value: '400',unit:'元', color: 'rgb(22, 241, 113)' },
        { label: '病重人数', value: '20',unit:'人', color: '#FFFF00' },
        { label: '病危人数', value: '40',unit:'人', color: '#FF0000' },
    ],
})
const vResize = {
    mounted(el, binding) {
        function debounce(fn, delay = 16) {
            let t = null
            return function () {
                if (t) {
                    clearTimeout(t)
                }
                const context = this
                const args = arguments
                t = setTimeout(function () {
                    fn.apply(context, args)
                }, delay)
            }
        }
        el._resizer = new window.ResizeObserver(debounce(binding.value, Number(binding.arg) || 16))
        el._resizer.observe(el)
    },
    unmounted(el) {
        el._resizer.disconnect()
    }
}

const initAdmST = function () {
    const id = 'adm-chart';
    if (myChartAry[id]) {
        myChartAry[id].dispose();
    }
    let dom = document.getElementById(id);
    dom.removeAttribute("_echarts_instance_");

    const chart = _this.$echarts.init(document.getElementById(id));
    let dObj = state.TimeRange;
    let xAxisData = [], DataAry1 = [], DataAry2 = [];
    for (let i in dObj) {
        xAxisData.push(dObj[i][0]);
        DataAry1.push(dObj[i][1]);
        DataAry2.push(dObj[i][2]);
    }
    const option = {
        color: ['#0000FF', '#00FF00'],
        tooltip: {
            trigger: 'axis',
            show: true,
            axisPointer: {
                type: 'shadow'
            },
        },
        grid: {
            top: 10,
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: xAxisData,
            axisLabel: {
                color: '#000',
                fontSize: 12
            }
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                color: '#000',
                fontSize: 12
            },
            splitLine: {
                show: true,
                lineStyle: {
                    //color: '#000',
                    width: 0.5,
                    type: 'dashed'  //设置网格线类型 dotted：虚线   solid:实线
                },
            },
        },
        series: [
            {
                name: '入院',
                data: DataAry1,
                type: 'line',
                areaStyle: {},
                emphasis: {
                    focus: 'series'
                },
            },
            {
                name: '出院',
                data: DataAry2,
                type: 'line',
                areaStyle: {},
                emphasis: {
                    focus: 'series'
                },
            }
        ]
    };
    chart.setOption(option, true);
    myChartAry[id] = chart;
}

const Initializer = function () {
    initAdmST()
}

const resize = function () {//设置表格和表单高度
    //var height = window.innerHeight * 0.6;
    //var width = window.innerWidth * 0.5;
    for (let i in myChartAry) {
        myChartAry[i].resize();
    }
}
onBeforeMount(() => {
});
onMounted(() => {
    nextTick(function () {
        window.addEventListener('resize', function () {
            resize()
        })
        Initializer();
    });
});
onBeforeUpdate(() => {
});
onUpdated(() => {
    resize()
});
</script>
    
<style rel="stylesheet/scss" lang="scss" scoped>
@font-face {
    font-family: electronicFont;
    src: url(/font/DS-DIGIT.TTF)
}
.adm-st{
    height: 110px; 
    width: 100%;
    border-bottom: 1px dashed;
    border-bottom-color: v-bind('theme.color');
    justify-content: space-around;
    align-items: center;
    padding: 4px;
}

.st-bar {
    width: 100%;
    padding: 4px;
    justify-content: space-around;
    align-items: center;
}

</style>