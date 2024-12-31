const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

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
