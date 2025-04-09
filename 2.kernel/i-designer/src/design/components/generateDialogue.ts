export const generateDialogue = (state: any, formModel: any) => {
  // 打开弹框前回调
  const beforeOpen = () => {
    if (state.dialogueConfig.options.event?.beforeOpen) {
      const code = state.dialogueConfig.options.event?.beforeOpen
      new Function('formModel', 'model', code)(formModel.value, state.dialogueConfig.form)
    }
  }

  // 关闭弹框前
  const beforeClose = () => {
    if (state.dialogueConfig.options.event?.beforeClose) {
      const code = state.dialogueConfig.options.event?.beforeClose
      new Function('formModel', 'model', code)(formModel.value, state.dialogueConfig.form)
    }
  }

  const onsubmit = () => {
    if (state.dialogueConfig.options.event?.onsubmit) {
      try {
        const code = state.dialogueConfig.options.event?.onsubmit
        new Function('formModel', 'model', code)(formModel.value, state.dialogueConfig.form)

        // 默认直接关闭弹窗
        state.dialogueConfig.visible = false
      } catch (error) {
        console.error(`onsubmit方法执行失败：${error}`)
      }
    }
  }

  return {
    beforeOpen,
    beforeClose,
    onsubmit,
  }
}
