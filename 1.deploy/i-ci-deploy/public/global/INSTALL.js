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

//基础配置
APP_GLOBAL.CONFIG = {
    NEED_TOKEN: 'N',
    BASE_URL: 'http://192.168.110.91:9000/api',
    FILE_URL: 'http://127.0.0.1:8020/vframe',
    ORG_CODE: 'X00000000000000',
    ORG_NAME: '四川大学华西医院',
    APP_LOGO: './image/logo/kzdz.png',
    APP_NAME: 'CI平台系统',
    APP_NAME_EN: 'CI Platform',
    APP_NAME_ICON: './image/logo/from_title.png',
    AVATAR: './image/avatar/Avatar_02.gif',
    // WEB_SOCKET_URL: 'http://192.168.110.91:9000/api/message/ws',
    //   APP_LOGIN_LOGO: '../image/logo/logo_chengan_02.png',
    PRODUCTORG: 'permanent', // 产品编码
}

//登录页轮播图,后期做配置
APP_GLOBAL.CAROUSEL = [{ fit: 'fill', url: './image/login.png' }]

APP_GLOBAL.APP_LOGIN_ICON = {
    userIcon: './image/icon/user.png',
    pwdIcon: './image/icon/pwd.png',
    roleIcon: './image/icon/role.png',
}

APP_GLOBAL.ICONS = [
    { type: 'el', label: 'Menu', value: 'Menu' },
    { type: 'element', label: 'Link', value: 'Link' },
    { type: 'el', label: 'Star', value: 'Star' },
    { type: 'el', label: 'Setting', value: 'Setting' },
    { type: 'el', label: 'Position', value: 'Position' },
    { type: 'el', label: 'User', value: 'User' },
    { type: 'el', label: 'Warning', value: 'Warning' },
    { type: 'el', label: 'More', value: 'More' },
]

// 登录页面配置
APP_GLOBAL.LOGIN = ''

//应用地址--开发
APP_GLOBAL.ENV = {}
APP_GLOBAL.ENV.DEV = {
    'ci-web': 'http://10.8.0.50:3066/',
    'demo--i-test': 'http://10.8.0.50:3081/',
    'i-hos-base': 'http://10.8.0.50:3098/'
}
//应用地址--发布
APP_GLOBAL.ENV.PRO = {
    'ci-web': 'http://192.168.110.90/dev/webapp/ci-web/',
}
//注册全局方法
APP_GLOBAL.FUNC = {}
