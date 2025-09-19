function nameSpace(name, alias) {
  var arr = name.split('.')
  var parent = 'window'
  for (var i = 0; i < arr.length; i++) {
    var next = parent + '.' + arr[i]
    if (typeof eval(next) == 'undefined') {
      eval(next + '= {}')
      parent = next
    }
  }
  eval(alias + ' = ' + name)
}
//var vframe = window.NameSpace || {};
nameSpace('APP_GLOBAL')

const __ENV__ = 'DEV'

//应用地址--开发
APP_GLOBAL.ENV = {}

//应用地址--开发
APP_GLOBAL.ENV = {}
APP_GLOBAL.ENV.DEV = {
  DEFAULT: {
    STATIC_PATH: '/',
    SERVER_PATH: '/api',
    STATIC_IP: 'http://localhost:3080',
    SERVER_IP: 'http://127.0.0.1:8181',
  },
}

//应用地址--发布
APP_GLOBAL.ENV.PRO = {
  DEFAULT: {
    STATIC_PATH: '/web/wos.internal-operation/static',
    SERVER_PATH: '/api',
    STATIC_IP: window.location.protocol + '//' + window.location.host,
    SERVER_IP: window.location.protocol + '//' + window.location.host,
  },
}
//注册全局方法
APP_GLOBAL.FUNC = {}
//基础配置
APP_GLOBAL.CONFIG = {
  NEED_TOKEN: 'N',
  STATIC_PATH: APP_GLOBAL.ENV[__ENV__]['DEFAULT'].STATIC_PATH,
  SERVER_PATH: APP_GLOBAL.ENV[__ENV__]['DEFAULT'].SERVER_PATH,
  STATIC_URL: APP_GLOBAL.ENV[__ENV__]['DEFAULT'].STATIC_IP + APP_GLOBAL.ENV[__ENV__]['DEFAULT'].STATIC_PATH,
  SERVER_URL: APP_GLOBAL.ENV[__ENV__]['DEFAULT'].SERVER_IP + APP_GLOBAL.ENV[__ENV__]['DEFAULT'].SERVER_PATH,
  ORG_CODE: 'X00000000000000',
  ORG_NAME: '四川大学华西医院',
  APP_LOGO:
    APP_GLOBAL.ENV[__ENV__]['DEFAULT'].STATIC_IP + APP_GLOBAL.ENV[__ENV__]['DEFAULT'].STATIC_PATH + '/image/logo/yiyuan.png',
  APP_NAME: '开发管理平台',
  APP_NAME_EN: 'Development management platform',
}

//登录页轮播图,后期做配置
APP_GLOBAL.CAROUSEL = [{ fit: 'fill', url: APP_GLOBAL.CONFIG['STATIC_URL'] + '/image/carousel/2.jpg' }]

APP_GLOBAL.VIEW = {
  INTERNAL: ['kernel--i-context', 'internal--i-bdp', 'internal--i-operation', 'internal--i-system'],
}
