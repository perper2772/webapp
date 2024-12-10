import { resolve } from 'path'
import { GitRevisionPlugin } from 'git-revision-webpack-plugin'

// 线上资源更新
export const createVersion = () => {
  const path = require('path')
  const fs = require('fs')
  const gitRevisionPlugin = new GitRevisionPlugin()
  const VERSION = `${gitRevisionPlugin.branch()}_${gitRevisionPlugin.version()}_${gitRevisionPlugin.commithash()}_${Date.now()}`
  const configJSON = require(resolve('public/config.json'))
  const configFile = path.resolve(__dirname, '../public/config.json')

  fs.writeFileSync(
    configFile,
    JSON.stringify(
      {
        ...configJSON,
        version: VERSION,
      },
      null,
      2
    )
  )
}

export function loadSrc() {
  const fs = require('fs')
  const path = require('path')

  const directoryPath = path.join(__dirname, '../../src/views/')

  const configFile = path.resolve(__dirname, './files.ts')

  console.log(`output->__dirname`, configFile)

  // fs.readFile(configFile, function (err, data) {
  //   if (err) {
  //     return console.error(err)
  //   }
  //   console.log('异步读取: ' + data.toString())
  // })

  // 读取目录
  fs.readdir(directoryPath, (err, files) => {
    if (err) {
      console.error('无法读取目录', err)
      return
    }

    // 过滤出文件夹
    const directories = files.filter((file) => {
      return fs.statSync(path.join(directoryPath, file)).isDirectory()
    })
    // 打印所有文件夹名
    console.log('所有文件夹：', directories)

    let str = `import { ref } from 'vue'
export const modules = ref({})
    `

    directories.map((filename: string) => {
      console.log(`output->filename`, filename)

      str += `
export function load${filename}() {
  //缓存引入的组件路径
  const btpModules = import.meta.glob(['../views/${filename}/**/**.vue'], {
    import: 'default',
    eager: true,
  })
  Object.assign(modules.value, btpModules)
}
`
    })

    fs.writeFileSync(configFile, str)
  })
}

export function autoNamePlugin() {
  let num = 0
  return {
    name: 'auto-name-plugin',
    transform(code: string, id: string) {
      if (id.endsWith('.vue')) {
        // 匹配 Vue 单文件组件的 script 部分
        const scriptMatch = code.match(/<script(.*?)>([\s\S]*?)<\/script>/)

        if (num < 2) {
          console.log(`output->ast num`, code)
          num++
        }

        if (scriptMatch) {
          console.log(`output->code, id`, scriptMatch, id)
          const scriptContent = scriptMatch[2]

          // 在 script 部分添加一个 name 属性
          const updatedScript = scriptContent.replace(/export default {/, 'export default { name: "MyComponent",')

          // 替换原有的 script 部分
          code = code.replace(scriptMatch[0], `<script${scriptMatch[1]}>${updatedScript}</script>`)
        }
      }

      return code
    },
  }
}
