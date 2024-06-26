<template>
    <div class="flex-column" style="height:100%;width:100%;" v-size-change:10="resize">
        <el-scrollbar wrap-style="width:100%;height:100%;">
            <div id="empl-chart">  
            </div>
            <div class="flex-row bed-st">
                <div id="bed-chart">
                    <Hydrograph 
                        :label="'床位使用率'" 
                        :value="state.BED.USAGE_PRO" 
                        :font-size="24" 
                        :font-color="'#16F171'" 
                        :border-color="'#16F171'" 
                        :outline="false"
                        style="width: 100%;height: 100%;"
                    />
                </div>
                <div class="flex-column" style="width: 50%;height: 100%;padding: 4px;">
  
                    <HexagonB font-size="24" font-color="#008000" icon="icon5#icon5-Bed" label="床位总数量" unit="张" :value="state.BED.TOTAL" style="width:100%;height: 50%;">
                        
                        <template #footer>
                            <v-icon @click="showMore" value="el#Promotion" :size="'12px'" :color="theme.color" :style="{ 'margin-left': '4px','cursor':'pointer' }" />
                        </template>
                    </HexagonB>

                    <HexagonB font-size="24" font-color="#800080" icon="icon5#icon5-Bed" label="床位占用数" unit="张" :value="state.BED.USAGE" style="width:100%;height: 50%;margin-top: 2px;"></HexagonB> 

                </div>
            </div>
        </el-scrollbar>
    </div>
</template>
    
<script setup>
import {
   reactive,nextTick,
    onBeforeMount,// 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate,// 在组件修改之前执行的函数
    onUpdated
} from 'vue'
import useTheme from "@e-hci/shared--hooks/src/use-theme";
const {theme} =useTheme();
import {Hydrograph,HexagonB,VIcon} from '@e-hci/shared--modules'
import * as echarts from 'echarts'
import 'echarts-liquidfill'

const props = defineProps({
})
let myChartAry = {}
const state = reactive({
    EMPL_Ary: [
        { value: 10, name: '主任医师' },
        { value: 15, name: '副主任医师' },
        { value: 20, name: '主治医师' },
        { value: 70, name: '护士' },
        { value: 20, name: '技师' },
    ],
    BED:{
        TOTAL:1024,
        USAGE:260,
        USAGE_PRO:0.2556
    }
})

const initEmplST = function () {
    var id = 'empl-chart';
    if (myChartAry[id]) {
        myChartAry[id].dispose();
    }
    let dom = document.getElementById(id);
    dom.removeAttribute("_echarts_instance_");

    const chart = echarts.init(document.getElementById(id));
    const option = {
        title: {
            show: false,
            text: '人员构成',
            left: 'left',
            textStyle: {
                color: '#000',
                fontSize: 10
            }
        },
        color: ['#4050FF', '#D8EB0A', '#16F171', '#05FBEA', '#FF00FF', '#409EFF', '#680AE3'],
        tooltip: {
            trigger: 'item',
            formatter: '{b} : {c} ({d}%)',
            textStyle: {
                color: '#000',
                fontSize: 10
            }
        },
        legend: {
            show: false,
            //orient: 'vertical',
            top: 'top',
            textStyle: {
                color: '#000',
                fontSize: 10
            }
        },
        series: [
            {
                name: '人员构成',
                type: 'pie',
                radius: '60%',
                center: ['50%', '55%'],
                avoidLabelOverlap: false,
                data: state.EMPL_Ary,
                //roseType: 'area',
                label: {
                    alignTo: 'edge',
                    formatter: '{name|{b}}:{value|{c}}',
                    minMargin: 20,
                    edgeDistance: 10,//文字边距
                    lineHeight: 15,
                    rich: {
                        name: {
                            fontSize: 10,
                            color: '#000'
                        },
                        value: {
                            fontSize: 10,
                            color: '#000'
                        }
                    }
                },
                labelLine: {
                    length: 20,
                    length2: 0,
                    maxSurfaceAngle: 80
                },
                labelLayout: function (params) {
                    const isLeft = params.labelRect.x < dom.offsetWidth / 2;
                    const points = params.labelLinePoints;
                    points[2][0] = isLeft
                        ? params.labelRect.x
                        : params.labelRect.x + params.labelRect.width;
                    return {
                        verticalAlign: 'bottom',
                        labelLinePoints: points
                    };
                },

                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)',
                    }
                }
            }
        ]
    };
    chart.setOption(option, true);
    myChartAry[id] = chart;
}

const initBedSt = function () {
    let USAGE_PRO=0.0;
    if(state.BED.TOTAL && parseFloat(state.BED.TOTAL)>0){
        USAGE_PRO=(parseFloat(state.BED.USAGE)/parseFloat(state.BED.TOTAL))
    }
    state.BED.USAGE_PRO=USAGE_PRO.toFixed(4);

}
const showMore=function(){
    alert(1)
}
const Initializer = function () {
    initEmplST()
    initBedSt()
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
#empl-chart{
    width: 100%;
    height: 180px; 
    border-bottom: 0.5px dashed;
    border-bottom-color: v-bind('theme.color');
}
.bed-st{
    width: 100%;
    height: 240px;
    border-bottom: 0.5px dashed;
    border-bottom-color: v-bind('theme.color');
}
#bed-chart{
    width: 50%; 
    height: 100%;
    border-right: 0.5px dashed;
    border-right-color: v-bind('theme.color');
    padding: 4px;
}


</style>