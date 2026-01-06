<template>
  <div class="spel-tree-table">
    <!-- 树形表格 -->
    <el-table
      :data="localTreeData"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      row-key="id"
      border
      style="width: 100%"
      @expand-change="handleExpandChange"
      default-expand-all
    >
      <el-table-column type="selection" width="45"></el-table-column>
      <!--<el-table-column type="index" width="45" label="序号"></el-table-column>-->
      <el-table-column label="节点类型" width="200">
        <template #default="{ row, $index }">
          <!-- 组条件显示"组条件"文字 -->
          <template v-if="row.isGroup">
            <span style="color: #909399">组条件</span>
          </template>
          <!-- 根条件显示"根条件"文字 -->
          <template v-else-if="!row.parentId && !row.isGroup">
            <span style="color: #909399">根条件</span>
          </template>
          <!-- 根条件显示"子条件"文字 -->
          <template v-else-if="row.parentId && !row.isGroup">
            <span style="color: #909399">子条件</span>
          </template>
        </template>
      </el-table-column>
      <!-- 逻辑关系列 -->
      <el-table-column label="逻辑关系" width="120">
        <template #default="{ row, $index }">
          <!-- 组条件显示"组条件"文字 -->
          <template v-if="row.isGroup && $index === 0"> </template>
          <!-- 根条件显示"根条件"文字 -->
          <template v-else-if="!row.parentId && $index === 0"> </template>
          <!-- 组内的第一个子条件隐藏逻辑关系 -->
          <template v-else-if="isFirstChildInGroup(row)"> </template>
          <!-- 其他情况显示逻辑关系选择器 -->
          <template v-else>
            <el-select v-model="row.logical" @change="handleDataChange" placeholder="逻辑关系" style="width: 100%">
              <el-option label="并且 (AND)" value="and"></el-option>
              <el-option label="或者 (OR)" value="or"></el-option>
            </el-select>
          </template>
        </template>
      </el-table-column>

      <!-- 字段选择列 -->
      <el-table-column label="变量" width="180">
        <template #default="{ row }">
          <el-input v-model="row.field" @change="handleFieldChange(row)" placeholder="输入变量名" v-if="!row.isGroup"></el-input>
        </template>
      </el-table-column>

      <!-- 运算符列 -->
      <el-table-column label="运算符" width="120">
        <template #default="{ row }">
          <el-select v-model="row.operator" @change="handleDataChange" placeholder="运算符" v-if="!row.isGroup">
            <el-option label="等于 ==" value="=="></el-option>
            <el-option label="不等于 !=" value="!="></el-option>
            <el-option label="大于 >" value=">"></el-option>
            <el-option label="大于等于 >=" value=">="></el-option>
            <el-option label="小于 <" value="<"></el-option>
            <el-option label="小于等于 <=" value="<="></el-option>
            <el-option label="包含于 in" value="in"></el-option>
            <el-option label="不包含于 not in" value="not in"></el-option>
          </el-select>
        </template>
      </el-table-column>

      <!-- 值输入列（动态类型） -->
      <el-table-column label="值">
        <template #default="{ row }">
          <template v-if="row.isGroup">
            <span style="color: #909399"></span>
          </template>
          <template v-else>
            <el-input v-model="row.value" @input="handleDataChange" placeholder="输入值"></el-input>
          </template>
        </template>
      </el-table-column>

      <!-- 操作列 -->
      <el-table-column label="操作" width="100">
        <template #default="{ row, $index }">
          <el-button-group size="small">
            <el-button type="primary" @click="addGroupCondition(row)" title="添加组条件">
              <el-icon><FolderAdd /></el-icon>
            </el-button>
            <el-button type="danger" @click="removeNode(row, $index)" title="删除">
              <el-icon><Delete /></el-icon>
            </el-button>
          </el-button-group>
        </template>
      </el-table-column>
    </el-table>

    <!-- 操作按钮 -->
    <div class="action-buttons">
      <el-button @click="addRootCondition" type="primary">
        <el-icon><Plus /></el-icon>添加根条件
      </el-button>
    </div>

    <!-- 生成的SpEL表达式预览 -->
    <div class="expression-preview">
      <el-input
        type="textarea"
        :rows="3"
        v-model="generatedExpression"
        readonly
        placeholder="此处将显示生成的SpEL表达式..."
      ></el-input>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed, onMounted, defineProps, defineEmits, watch, defineExpose, nextTick } from 'vue'
  import { ElMessage } from 'element-plus'
  import { Plus, FolderAdd, Delete } from '@element-plus/icons-vue'
  // 定义props
  const props = defineProps({
    expressionTree: {
      type: Object,
      default: () => ({
        id: '',
        expression: '',
        valid: false,
        treeData: [],
      }),
    },
  })

  // 内部维护的树数据（克隆自props）
  const localTreeData = ref([])

  // 生成的SpEL表达式
  const generatedExpression = ref('')

  // 表达式是否有效
  const expressionValid = ref(false)

  // 克隆props数据到本地
  const cloneTreeData = () => {
    if (props.expressionTree && props.expressionTree.treeData) {
      localTreeData.value = JSON.parse(JSON.stringify(props.expressionTree.treeData))
    } else {
      localTreeData.value = []
    }
  }

  // 判断是否是组内的第一个子条件
  const isFirstChildInGroup = (row) => {
    if (!row.parentId) return false // 没有父节点，不是组内子条件

    // 查找父节点
    const findParent = (nodes, parentId) => {
      for (const node of nodes) {
        if (node.id === parentId) {
          return node
        }
        if (node.children && node.children.length > 0) {
          const found = findParent(node.children, parentId)
          if (found) return found
        }
      }
      return null
    }

    const parent = findParent(localTreeData.value, row.parentId)
    if (parent && parent.children && parent.children.length > 0) {
      // 如果是父节点的第一个子节点，且父节点是组
      return parent.isGroup && parent.children[0].id === row.id
    }
    return false
  }

  // 处理数据变化
  const handleDataChange = () => {
    generateSpEL()
  }

  // 处理字段变化
  const handleFieldChange = (row) => {
    row.value = '' // 切换字段时清空原有值
    handleDataChange()
  }

  // 添加根条件
  const addRootCondition = () => {
    const newNode = {
      id: `node-${Date.now()}-${Math.random()}`,
      logical: 'and',
      field: '',
      operator: '==',
      value: '',
      children: [],
      isGroup: false,
    }

    localTreeData.value.push(newNode)
    handleDataChange()
  }

  // 添加组条件
  const addGroupCondition = (node) => {
    const newTreeData = JSON.parse(JSON.stringify(localTreeData.value))

    const findAndUpdateNode = (nodes, targetNode) => {
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].id === targetNode.id) {
          // 如果当前节点已经是组，直接添加子条件
          if (nodes[i].isGroup) {
            if (!nodes[i].children) {
              nodes[i].children = []
            }

            const newNode = {
              id: `node-${Date.now()}-${Math.random()}`,
              logical: 'and',
              field: '',
              operator: '==',
              value: '',
              children: [],
              parentId: nodes[i].id,
              isGroup: false,
            }

            nodes[i].children.push(newNode)
          } else {
            // 将当前节点转换为组
            nodes[i].isGroup = true

            // 创建第一个子条件，继承当前节点的属性
            const firstChild = {
              id: `node-${Date.now()}-${Math.random()}`,
              logical: 'and',
              field: nodes[i].field,
              operator: nodes[i].operator,
              value: nodes[i].value,
              children: [],
              parentId: nodes[i].id,
              isGroup: false,
            }

            // 创建第二个子条件（空条件）
            const secondChild = {
              id: `node-${Date.now()}-${Math.random()}`,
              logical: 'and',
              field: '',
              operator: '==',
              value: '',
              children: [],
              parentId: nodes[i].id,
              isGroup: false,
            }

            // 清空当前节点的条件属性，只保留逻辑关系
            nodes[i].field = ''
            nodes[i].operator = '=='
            nodes[i].value = ''
            nodes[i].children = [firstChild, secondChild]
          }
          return true
        }
        if (nodes[i].children && nodes[i].children.length > 0) {
          if (findAndUpdateNode(nodes[i].children, targetNode)) {
            return true
          }
        }
      }
      return false
    }

    findAndUpdateNode(newTreeData, node)
    localTreeData.value = newTreeData
    handleDataChange()
  }

  // 删除节点
  const removeNode = (node, index) => {
    const newTreeData = JSON.parse(JSON.stringify(localTreeData.value))

    const removeFromTree = (tree, targetNode) => {
      for (let i = 0; i < tree.length; i++) {
        if (tree[i].id === targetNode.id) {
          tree.splice(i, 1)
          return true
        }
        if (tree[i].children && tree[i].children.length > 0) {
          if (removeFromTree(tree[i].children, targetNode)) {
            return true
          }
        }
      }
      return false
    }

    removeFromTree(newTreeData, node)
    localTreeData.value = newTreeData
    handleDataChange()
  }

  // 处理展开变化（用于懒加载）
  const handleExpandChange = (row, expandedRows) => {
    // 可以在这里实现懒加载逻辑
    console.log('展开状态变化:', row, expandedRows)
  }

  // 生成SpEL表达式的核心方法
  const generateSpEL = () => {
    const processNode = (node, isRootLevel = false) => {
      // 如果是组节点，处理子节点
      if (node.isGroup) {
        let childExpression = ''
        if (node.children && node.children.length > 0) {
          const childExpressions = []

          node.children.forEach((child, index) => {
            const childExpr = processNode(child)
            if (childExpr) {
              // 第一个子条件不添加逻辑关系符
              if (index === 0) {
                childExpressions.push(childExpr)
              } else {
                // 后续子条件添加逻辑关系符
                childExpressions.push(`${child.logical} ${childExpr}`)
              }
            }
          })

          if (childExpressions.length > 0) {
            // 将子条件组合并用括号包裹
            childExpression = `(${childExpressions.join(' ')})`
            return childExpression
          }
        }
        return ''
      }

      // 检查节点是否有效
      const isValidNode = node.field && node.operator && node.value !== '' && node.value !== null

      // 处理子节点
      let childExpression = ''
      if (node.children && node.children.length > 0) {
        const childExpressions = []

        node.children.forEach((child, index) => {
          const childExpr = processNode(child)
          if (childExpr) {
            // 第一个子条件不添加逻辑关系符
            if (index === 0) {
              childExpressions.push(childExpr)
            } else {
              // 后续子条件添加逻辑关系符
              childExpressions.push(`${child.logical} ${childExpr}`)
            }
          }
        })

        if (childExpressions.length > 0) {
          // 将子条件组合并用括号包裹
          childExpression = `(${childExpressions.join(' ')})`
        }
      }

      // 生成当前节点的表达式
      let currentExpression = ''
      if (isValidNode) {
        if (node.operator === 'in' || node.operator === 'not in') {
          const values = Array.isArray(node.value) ? node.value.join(',') : node.value
          currentExpression = `${node.field} ${node.operator} {${values}}`
        } else {
          const formattedValue = isNaN(node.value) ? `'${node.value}'` : node.value
          currentExpression = `${node.field} ${node.operator} ${formattedValue}`
        }
      }

      // 组合当前表达式和子表达式
      if (currentExpression && childExpression) {
        const logicalOp = node.logical || 'and'
        return `(${currentExpression} ${logicalOp} ${childExpression})`
      } else if (currentExpression) {
        return currentExpression
      } else if (childExpression) {
        return childExpression
      }

      return ''
    }

    // 处理根级别的所有条件
    const rootExpressions = []
    localTreeData.value.forEach((node, index) => {
      const expr = processNode(node, true)
      if (expr) {
        // 根级别的第一个条件不加逻辑运算符
        if (index === 0) {
          rootExpressions.push(expr)
        } else {
          // 后续根条件：使用根节点自身的逻辑运算符
          rootExpressions.push(`${node.logical} ${expr}`)
        }
      }
    })

    const finalExpression = rootExpressions.join(' ')
    generatedExpression.value = finalExpression || '请配置表达式条件'
    expressionValid.value = !!finalExpression && finalExpression !== '请配置表达式条件'
  }

  // 提供给父组件调用的方法 - 获取表达式树数据
  const getExpressionTree = () => {
    return {
      id: props.expressionTree.id,
      expression: generatedExpression.value,
      valid: expressionValid.value,
      treeData: JSON.parse(JSON.stringify(localTreeData.value)), // 返回深拷贝数据
    }
  }

  // 提供给父组件调用的方法 - 验证表达式
  const validateExpression = () => {
    generateSpEL()
    return expressionValid.value
  }

  // 提供给父组件调用的方法 - 获取SpEL表达式
  const getSpELExpression = () => {
    return generatedExpression.value
  }

  // 提供给父组件调用的方法 - 重置为初始状态
  const resetToInitial = () => {
    cloneTreeData()
    generateSpEL()
  }

  // 提供给父组件调用的方法 - 清空所有数据
  const clearAll = () => {
    localTreeData.value = []
    generatedExpression.value = ''
    expressionValid.value = false
  }

  // 监听props变化，重新克隆数据（当父组件更新props时）
  watch(
    () => props.expressionTree,
    () => {
      cloneTreeData()
      generateSpEL()
    },
    { deep: true }
  )

  // 初始化
  onMounted(() => {
    cloneTreeData()

    // 如果初始数据为空，添加一个根条件
    if (localTreeData.value.length === 0) {
      nextTick(() => {
        addRootCondition()
      })
    } else {
      generateSpEL()
    }
  })

  // 暴露方法给父组件
  defineExpose({
    getExpressionTree,
    validateExpression,
    getSpELExpression,
    resetToInitial,
    clearAll,
  })
</script>

<style scoped>
  .spel-tree-table {
    padding: 20px;
  }

  .action-buttons {
    margin: 12px 0;
    text-align: center;
  }

  .expression-preview {
    margin-top: 20px;
    padding: 16px;
    background-color: #f8f9fa;
    border-radius: 4px;
  }

  :deep(.el-table .el-table__row) {
    transition: background-color 0.3s;
  }

  :deep(.el-table .el-table__row:hover) {
    background-color: #f5f7fa;
  }

  /* 组节点的样式 */
  :deep(.el-table .el-table__row.group-node) {
    background-color: #f0f9ff;
  }

  :deep(.el-table .el-table__row.group-node:hover) {
    background-color: #e6f7ff;
  }
</style>
