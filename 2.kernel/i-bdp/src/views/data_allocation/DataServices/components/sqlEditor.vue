<template>
  <div class="editor-container" ref="editorRef"></div>
</template>
<script setup lang="ts">
  import { reactive, ref, onMounted, onUnmounted, watch } from 'vue'
  import { EditorView } from 'codemirror'
  import { sql } from '@codemirror/lang-sql'
  const props = defineProps<{
    modelValue: string
  }>()
  const emits = defineEmits(['update:modelValue', 'changeTextarea'])
  // DOM 元素引用
  const editorRef = ref<HTMLDivElement | null>(null)
  let view = ref<EditorView | null>(null)
  
  // 监听 modelValue 变化并更新编辑器内容
  watch(() => props.modelValue, (newVal) => {
    if (view.value && newVal !== view.value.state.doc.toString()) {
      // 对于大文本，分批更新以避免阻塞UI
      const MAX_CHUNK_SIZE = 50000; // 50KB chunks
      if (newVal.length > MAX_CHUNK_SIZE) {
        // 清空现有内容
        view.value.dispatch({
          changes: {
            from: 0,
            to: view.value.state.doc.length,
            insert: ""
          }
        });
        
        // 分批插入内容
        let pos = 0;
        const insertChunk = () => {
          if (pos < newVal.length) {
            const chunk = newVal.slice(pos, pos + MAX_CHUNK_SIZE);
            view.value!.dispatch({
              changes: {
                from: pos,
                to: pos,
                insert: chunk
              }
            });
            pos += MAX_CHUNK_SIZE;
            
            // 使用setTimeout避免阻塞UI
            setTimeout(insertChunk, 0);
          }
        };
        
        insertChunk();
      } else {
        // 小文本直接更新
        view.value.dispatch({
          changes: {
            from: 0,
            to: view.value.state.doc.length,
            insert: newVal
          }
        });
      }
    }
  })
  
  onMounted(() => {
    if (!editorRef.value) return
    if (editorRef.value) {
      // 初始化编辑器
      view.value = new EditorView({
        doc: props.modelValue,
        extensions: [
          sql(), // 启用 SQL 语言支持（包括语法高亮和自动补全）
          // autocompletion(), // 启用自动补全功能
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              const content = update.state.doc.toString()
              emits('update:modelValue', content)
              emits('changeTextarea', content)
            }
          }),
          EditorView.theme({
            '&': {
              backgroundColor: '#000000',
              color: '#ffffff',
              height: '100%',
              width: '100%',
            },
            '.cm-content': {
              caretColor: '#ffffff', // 光标颜色
              backgroundColor: '#000000',
              color: '#ffffff',
              height: '100%',
              width: '100%',
            },
            '.cm-line': {
              paddingLeft: '10px',
              wordWrap: 'break-word',
              whiteSpace: 'pre-wrap', // 改为 pre-wrap 以更好地处理长行
              lineHeight: '1.5' // 增加行高提高可读性
            },
            '.cm-gutters': {
              backgroundColor: '#1e1e1e',
              color: '#888',
              borderRight: '1px solid #333',
            },
            '.cm-scroller': {
              overflowY: 'auto',
              overflowX: 'auto', // 改为 auto 以支持横向滚动
              height: '100%'
            }
          }),
        ],
        parent: editorRef.value,
      })
      // 可选：强制聚焦到编辑器
      // view.value.focus()
    }
  })
  onUnmounted(() => {
    if (view.value) {
      view.value.destroy()
      view.value = null
    }
  })

  defineExpose({
    view: view.value,
  })
</script>
<style scoped lang="scss">
  .editor-container {
    width: 100%;
    height: 600px; // 增加默认高度到600px
    border: 1px solid #ccc;
    border-radius: 4px;
    overflow: hidden;
    background: #000;
    color: #fff;
    caret-color: #000;
  }
</style>