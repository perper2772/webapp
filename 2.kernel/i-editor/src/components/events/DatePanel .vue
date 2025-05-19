<template>
  <div class="date-panel">
    <div class="picker-editor">
      <el-input :value="date" />
      <el-time-picker v-model="time" value-format="HH:mm:ss" :clearable="false" />
    </div>
    <el-calendar v-model="calendarDate" class="calendar">
      <template #date-cell="{ data }">
        <p :class="data.isSelected ? 'is-selected' : ''">
          {{ data.day.split('-').slice(2).join('-') }}
          {{ data.isSelected ? '✔️' : '' }}
        </p>
      </template>
      <!-- 自定义日历头部 -->
      <template #header>
        <div class="left">
          <!-- 年份减少按钮 -->
          <el-icon class="d-arrow-left" @click="changeDate(-1, 'year')"><DArrowLeft /></el-icon>
          <!-- 月份减少按钮 -->
          <el-icon class="arrow-left" @click="changeDate(-1, 'month')"><ArrowLeft /></el-icon>
        </div>
        <!-- 当前年份和月份显示 -->
        <span class="date"> {{ currentYear }} 年 {{ currentMonth }} 月</span>
        <div class="right">
          <!-- 月份增加按钮 -->
          <el-icon class="d-arrow-right" @click="changeDate(1, 'month')"><ArrowRight /></el-icon>
          <!-- 年份增加按钮 -->
          <el-icon class="arrow-right" @click="changeDate(1, 'year')"><DArrowRight /></el-icon>
        </div>
      </template>
    </el-calendar>
    <div class="footer">
      <el-button @click="clear">清除</el-button>
      <el-button @click="submit">确定</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import moment from 'moment'

  // 定义组件的 props
  const props = defineProps({
    confirm: {
      type: Function,
    },
    /*时间格式*/
    format: {
      type: String,
      default: 'YYYY-MM-DD HH:mm:ss',
    },
  })

  // 当前时间，格式为 HH:mm:ss
  const time = ref<string>(moment().format('HH:mm:ss'))

  // 当前选中的日期，默认为今天
  const calendarDate = ref<Date>(new Date())

  // 计算属性：格式化后的日期
  const date = computed<string>(() => moment(calendarDate.value).format('YYYY-MM-DD'))

  // 计算属性：当前年份
  const currentYear = computed<string>(() => moment(calendarDate.value).format('YYYY'))

  // 计算属性：当前月份
  const currentMonth = computed<string>(() => moment(calendarDate.value).format('MM'))

  /**
   * 修改日期
   * @param amount - 增加或减少的数量
   * @param unit - 单位（'year' 或 'month'）
   */
  const changeDate = (amount: number, unit: 'year' | 'month'): void => {
    calendarDate.value = moment(calendarDate.value).add(amount, unit).toDate()
  }

  // 确认选择的日期和时间
  const submit = (): void => {
    //返回对应时间格式
    props.confirm?.(`${moment(`${date.value} ${time.value}`).format(props.format)}`)
  }

  //清除
  const clear = () => {
    props.confirm?.('')
  }
</script>

<style scoped lang="scss">
  .date-panel {
    width: 350px;
    .picker-editor {
      display: flex;
      gap: 5px;
    }
    .calendar {
      :deep {
        .el-calendar__header {
          padding: 10px 0;
          .tool-bar {
            display: flex;
            justify-content: space-between;
          }
          .el-icon {
            margin: 0 5px;
            cursor: pointer;
            color: #303133;
            &:hover {
              color: #409eff;
            }
          }
          .left,
          .right {
            display: flex;
            align-items: center;
          }
          .date {
            color: #606266;
            font-size: 15px;
          }
        }
        .el-calendar__body {
          padding: 0;
          .is-selected {
            color: #1989fa;
          }
        }

        .el-calendar-day {
          height: 33px;
          padding: 5px;
        }
      }
    }
    .footer {
      display: flex;
      justify-content: flex-end;
      border-top: 1px solid #e4e7ed;
      margin-top: 10px;
      padding-top: 10px;
      padding-right: 10px;
    }
  }
</style>
