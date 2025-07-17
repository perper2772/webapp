export interface PrintConfig {
  fileName?: string
  title?: string
  deviceName?: string
  silent?: boolean // true=静默打印，无弹窗
  printBackground?: boolean // 打印背景颜色
  landscape?: boolean // false=纵向, true=横向
  pageSize?: string // 'A5', // 纸张大小
  margins?: { marginType: 'default' } // 可选 "none" | "default" | "custom"
}

export const Print = (
  html: string,
  config: PrintConfig = {
    fileName: 'print',
  },
  type: string
) => {
  console.log(`output->html`, html)
  // eslint-disable-next-line no-console
  return new Promise((resolve) => {
    fetch('http://localhost:16888/print', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type,
        config,
        content: html,
      }),
    })
      .then((response) => response.json())
      .then((data) => console.log('data', JSON.parse(data.data)))
  })
}
