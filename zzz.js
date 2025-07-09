const { fstatSync } = require('fs')

const os = require('os')

const dns = require('node:dns')

console.log(`output->getServers`, dns.getServers())

dns.resolve4('localhost', (err, addresses) => {
  if (err) throw err

  console.log(`addresses: ${JSON.stringify(addresses)}`)

  addresses.forEach((a) => {
    dns.reverse(a, (err, hostnames) => {
      if (err) {
        throw err
      }
      console.log(`reverse for ${a}: ${JSON.stringify(hostnames)}`)
    })
  })
})

dns.lookupService('127.0.0.1', 3088, (err, hostname, service) => {
  console.log('222222222', hostname, service)
  // Prints: localhost ssh
})

// 获取IP地址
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

console.log('getIpAddress', getIpAddress())
console.log('__dirname', __dirname)

console.log(`%cfffffffffffffffff`, 'color:red;')
console.log(`\x1b[36m%s\x1b[0m`, 'color:red;')
console.log(`\x1b[35m%s\x1b[0m`, 'color:f;')
