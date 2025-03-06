<template>
  <div class="date-selector">
    <div style="display: flex; align-items: center; width: 100%">
      <el-input disabled v-model="formattedDate" placeholder="Please input" style="width: 50%" />
      <el-time-picker style="width: 50%" v-model="selectedTime" placeholder="选择时间"></el-time-picker>
    </div>
    <el-calendar v-model="selectedDate" ref="calendar">
      <template #header>
        <el-button-group>
          <el-tooltip effect="dark" content="上一年" placement="top-start">
            <el-button size="small" @click="selectDate('prev-year')">&lt;&lt;</el-button>
          </el-tooltip>
          <el-tooltip effect="dark" content="上一月" placement="top-start">
            <el-button size="small" @click="selectDate('prev-month')">&lt;</el-button>
          </el-tooltip>

          <!-- <span>{{ date }}</span> -->
          <el-button size="small" @click="selectDate('today')">今日</el-button>
          <el-tooltip effect="dark" content="下一月" placement="top-start">
            <el-button size="small" @click="selectDate('next-month')"> > </el-button>
          </el-tooltip>
          <el-tooltip effect="dark" content="下一年" placement="top-start">
            <el-button size="small" @click="selectDate('next-year')">>></el-button>
          </el-tooltip>
        </el-button-group>
      </template>
    </el-calendar>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed, watch, defineProps, defineEmits, onMounted, nextTick } from 'vue'
  import type { CalendarDateType, CalendarInstance } from 'element-plus'
  import { textdateInput } from '../../dataset/constant/ElasticArea' // 引入数据
  const props = defineProps({
    data: {
      type: Object,
      default: {
        ...textdateInput,
      },
    },
    visible: {
      type: Boolean,
      default: false,
    },
  })

  const emit = defineEmits<{
    (e: 'update', value: string): void
  }>()
  const calendar = ref<CalendarInstance>()
  const selectedDate = ref(new Date())
  const selectedTime = ref(new Date())

  const fullDateTime = computed(() => {
    const date = new Date(selectedDate.value)
    const time = selectedTime.value
    date.setHours(time.getHours(), time.getMinutes(), time.getSeconds(), time.getMilliseconds())
    return date
  })

  const formattedDateTime = computed(() => {
    return formatDate(fullDateTime.value, props.data.format)
  })

  watch(
    () => props.visible,
    (newValue) => {
      console.log('visible变化了', newValue)
      if (newValue) {
        selectedDate.value = new Date()
        selectedTime.value = new Date()
        // 在这里处理 visible 变化后的逻辑
      }
    },
    {
      deep: true,
      immediate: true,
    }
  )
  watch(
    formattedDateTime,
    (newValue) => {
      emit('update', newValue)
    },
    {
      deep: true,
      immediate: true,
    }
  )

  const formattedDate = computed(() => {
    return formatDates(fullDateTime.value)
  })
  const selectDate = (val: CalendarDateType) => {
    if (!calendar.value) return
    calendar.value.selectDate(val)
  }
  //转换时间为yyyy-MM-dd格式
  function formatDates(date: Date) {
    return formatDate(date, 'yyyy-MM-dd')
  }

  function formatDate(date: Date, formats: string): string {
    let format = formats ? formats : 'yyyy-MM-dd HH:mm:ss'
    const o = {
      'M+': date.getMonth() + 1, // 月份
      'd+': date.getDate(), // 日
      'H+': date.getHours(), // 小时
      'm+': date.getMinutes(), // 分
      's+': date.getSeconds(), // 秒
      'q+': Math.floor((date.getMonth() + 3) / 3), // 季度
      S: date.getMilliseconds(), // 毫秒
    } as const

    const yearMatch = format.match(/(y+)/)
    if (yearMatch) {
      format = format.replace(yearMatch[0], (date.getFullYear() + '').substr(4 - yearMatch[0].length))
    }
    Object.entries(o).forEach(([key, value]) => {
      const match = format.match(new RegExp(`(${key})`))
      if (match) {
        format = format.replace(match[0], match[0].length === 1 ? value.toString() : ('00' + value).slice(-2))
      }
    })

    // 添加对中文格式的支持
    const chineseFormatMap = {
      年: 'YYYY',
      月: 'MM',
      日: 'DD',
      时: 'HH',
      分: 'mm',
      秒: 'ss',
    }

    Object.entries(chineseFormatMap).forEach(([chineseKey, regexKey]) => {
      const match = format.match(new RegExp(`(${chineseKey})`))
      if (match) {
        const regex = new RegExp(`(${regexKey})`)
        const regexMatch = format.match(regex)
        if (regexMatch) {
          format = format.replace(
            match[0],
            regexMatch[0].length === 1
              ? o[regexKey as keyof typeof o].toString()
              : ('00' + o[regexKey as keyof typeof o]).slice(-2)
          )
        }
      }
    })
    return format
  }
</script>
<style scoped>
  .date-selector {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  :deep(.el-calendar-day) {
    height: 33px;
    line-height: 33px;
    text-align: center;
    padding: 0;
  }
  :deep(.el-calendar__body) {
    padding: 0 16px;
  }
  :deep(.el-calendar__header) {
    justify-content: center;
    padding: 4px 16px;
    position: relative;
  }
  .today {
    position: absolute;
    right: 0;
  }
</style>
