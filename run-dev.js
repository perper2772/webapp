const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')
const os = require('os')

// 读取配置文件
const configPath = path.join(__dirname, '.env')
let envVariables = {}

try {
  const envFileContent = fs.readFileSync(configPath, 'utf-8')
  // 将内容拆分为行，然后遍历每一行并解析键值对
  envFileContent.split('\n').forEach((line) => {
    // 忽略注释行（以 # 开头）和空行
    if (line.trim() && !line.startsWith('#')) {
      const [key, value] = line.split('=').map((part) => part.trim())
      if (key && value) {
        envVariables[key] = value
      }
    }
  })
} catch (err) {
  console.error('Error reading vite.config.json', err)
  process.exit(1)
}

// 根据配置决定执行哪个命令
const env = envVariables.VITE_DEPLOY_APP || 'development'

modifyDeployInstall()
let npmScript = 'dev' // 默认执行 dev
npmScript = `dev:${env}`
console.log(`Running npm run ${npmScript}...`)

// 执行 npm 脚本命令
try {
  execSync(`npm run ${npmScript}`, { stdio: 'inherit' })
} catch (err) {
  console.error(`Error executing npm run ${npmScript}`, err)
  process.exit(1)
}

// 将启动子应用服务的ip修改为本地ip地址
function modifyDeployInstall() {
  const deployfilePath = path.join(__dirname, `./1.deploy/${env}/public/global/INSTALL.js`)
  // let envVariables = {}
  const envFileContent = fs.readFileSync(deployfilePath, 'utf-8')

  // 使用正则匹配APP_GLOBAL.ENV.DEV对象
  const devEnvRegex = /APP_GLOBAL\.ENV\.DEV\s*=\s*({[\s\S]*?})/m
  const match = envFileContent.match(devEnvRegex)

  if (!match) {
    console.log('未找到APP_GLOBAL.ENV.DEV配置')
    return
  }

  const localIP = getIpAddress()

  // 提取并修改DEV配置
  let devConfigStr = match[1]
  const devConfig = eval(`(${devConfigStr})`) // 安全地将字符串转为对象

  // 替换每个URL的主机名
  Object.keys(devConfig).forEach((key) => {
    const originalUrl = devConfig[key]
    const url = new URL(devConfig[key])
    url.hostname = localIP
    devConfig[key] = url.toString()
  })

  // 将对象转换回字符串（保持原始缩进格式）
  const newDevConfigStr = JSON.stringify(devConfig, null, 2).replace(/"/g, "'") // 保持原始单引号风格

  // 创建新内容
  const newContent = envFileContent.replace(devEnvRegex, `APP_GLOBAL.ENV.DEV = ${newDevConfigStr}`)

  // 写回文件
  fs.writeFileSync(deployfilePath, newContent, 'utf8')
  console.log(`\x1b[33m%s\x1b[0m`, `${deployfilePath} 启动服务子应用IP地址修改为 ${localIP} 本地网络服务成功`)
}

function getIpAddress() {
  // 获取网络接口
  var ifaces = os.networkInterfaces()

  // 遍历网络接口
  for (var dev in ifaces) {
    let iface = ifaces[dev]

    // 遍历网络接口中的地址
    for (let i = 0; i < iface.length; i++) {
      let { family, address, internal } = iface[i]

      // 如果地址是IPv4，不是本地地址，且不是内部地址，则返回该地址
      if (family === 'IPv4' && address !== '127.0.0.1' && !internal) {
        return address
      }
    }
  }
}
