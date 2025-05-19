<template>
  <div class="drop-down">
    <div class="dropdown-wrap">
      <div
        :class="['dropdown-item', { active: selectList.includes(item) }]"
        v-for="item in dropdownList"
        :key="item"
        @click="selectChange(item)"
      >
        <span> {{ item }}</span>
        <el-icon v-if="selectList.includes(item)"><Check /></el-icon>
      </div>
    </div>
    <div class="footer">
      <el-button type="primary" @click="submit">确定</el-button>
      <el-button @click="clear">清除</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import { clearInvalidStrArrSpaces } from '../../utils/clearInvalidSpaces'
  const props = defineProps({
    confirm: {
      type: Function,
    },
    /* 下拉选项列表 */
    option: {
      type: String,
      default: '',
    },
    /* 是否多选 */
    isSelection: {
      type: Boolean,
      default: false,
    },
  })

  // 处理 option 字符串为下拉列表数组
  const dropdownList = computed<string[]>(() => clearInvalidStrArrSpaces(props.option.split('\n')))

  // 当前选中的项（支持多选）
  const selectList = ref<string[]>([])

  /**
   * 选项点击事件
   * @param val 当前点击的选项
   */
  const selectChange = (val: string) => {
    if (props.isSelection) {
      // 多选模式：切换选中状态
      if (selectList.value.includes(val)) {
        selectList.value.splice(selectList.value.indexOf(val), 1)
      } else {
        selectList.value.push(val)
      }
    } else {
      // 单选模式：只保留当前项并自动提交
      selectList.value = [val]
      submit()
    }
  }

  //提交选中项
  const submit = () => {
    props.confirm?.(selectList.value.join(','))
  }

  //清除
  const clear = () => {
    props.confirm?.('')
  }
</script>

<style scoped lang="scss">
  .drop-down {
    .dropdown-wrap {
      display: flex;
      flex-direction: column;
      border-bottom: 1px solid #ebeef5;
      .dropdown-item {
        height: 35px;
        line-height: 35px;
        padding-left: 10px;
        cursor: pointer;
        color: #606266;
        display: flex;
        justify-content: space-between;
        align-items: center;
        &:hover {
          background-color: #f5f7fa;
        }
      }
      .active {
        color: #409eff;
        font-weight: 700;
      }
    }
    .footer {
      display: flex;
      justify-content: center;
      margin-top: 10px;
    }
  }
</style>
