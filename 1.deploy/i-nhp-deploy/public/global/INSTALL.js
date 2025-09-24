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
  // BASE_URL: 'http://192.168.110.90/api',
  BASE_URL: 'http://192.168.110.91:9000/api',
  MsC_URL: 'http://192.168.110.91:9000/api/hit-data-standard-station',
  FILE_URL: 'http://127.0.0.1:8020/vframe',
  WEB_SOCKET_URL: 'http://192.168.110.91:9000/api/message/ws',
  MESSAGE_URL: 'http://192.168.110.91:9000/api',
  ORG_CODE: 'X00000000000000',
  ORG_NAME: '四川大学华西医院',
  APP_LOGO: './image/logo/kzdz.png',
  APP_NAME: '药品综合监管平台',
  APP_NAME_EN: 'Drug Comprehensive Platform',
  APP_NAME_ICON: './image/logo/from_title.png',
  AVATAR: './image/avatar/Avatar_02.gif',
  //   PAY_URL: 'http://192.168.110.75/dev/kzkj/hos/pay',
  //   FILE_URL: 'http://localhost:8080/dev/kzkj/hos',
  //   WEB_SOCKET_URL: 'http://192.168.10.103:8083/pro/kzkj/hos',
  //   Blood_Sugar_URL: 'http://192.168.10.92:8080',
  //   Nosocomial_Infections_URL: 'http://192.168.10.88:8080',
  //   Holographic_View_URL: 'http://192.168.10.82:60000',
  //   // APP_LOGO: '../image/logo/logo_chengan_01.png',
  //   APP_LOGIN_LOGO: '../image/logo/logo_chengan_02.png',
  PRODUCTORG: 'MSC', // 产品编码
}

//登录页轮播图,后期做配置
APP_GLOBAL.CAROUSEL = [{ fit: 'fill', url: './image/carousel/login.png' }]
let ApplicationList = [
  { name: '药品综合监管平台', path: 'ypjg-yp', en: 'Drug Comprehensive Platform' },
  { name: '区域分级诊疗平台', path: 'fjzl-fj', en: 'Graded diagnosis Platform' },
  { name: '健康宣教平台', path: 'jkxj-xj', en: 'Health Education Platform' },
  { name: '区域数据资源中心', path: 'sjzy-dz', en: 'Data Resources Center' },
  { name: '全民健康信息化平台', path: 'nhp-qm', en: 'National Health Platform' },
  { name: '统一身份认证中心', path: 'sqzx-ss', en: 'Authentication Center' },
  { name: '检查检验互认平台', path: 'jcjyhr-jy', en: 'Mutual Recognition Platform' },
  { name: '区域决策分析中心', path: 'jjfx-jc', en: 'Decision Analysis Center' },
  { name: '数据研判决策一体化平台', path: 'ypjcpt-jc', en: 'Data Integration Platform' },
  { name: '全民健康信息化平台', path: 'localhost', en: 'National Health Platform' },
]

//获取当前页面的URL
let fullURL = window.location.href

let filters = ApplicationList.find((item) => {
  //fullURL 中 包含 item.path
  return fullURL.indexOf(item.path) > -1
})
if (filters) {
  APP_GLOBAL.CONFIG.APP_NAME = filters.name
  APP_GLOBAL.CONFIG.APP_NAME_EN = filters.en
}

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
  { type: 'el', label: 'Edit', value: 'Edit' },
  { type: 'el', label: 'Delete', value: 'Delete' },
  { type: 'el', label: 'Operation', value: 'Operation' },
  { type: 'el', label: 'InfoFilled', value: 'InfoFilled' },
  { type: 'el', label: 'WarningFilled', value: 'WarningFilled' },
  { type: 'el', label: 'HomeFilled', value: 'HomeFilled' },
  { type: 'el', label: 'Tools', value: 'Tools' },
  { type: 'el', label: 'UploadFilled', value: 'UploadFilled' },
  { type: 'el', label: 'Histogram', value: 'Histogram' },
  { type: 'el', label: 'Share', value: 'Share' },
  { type: 'el', label: 'Grid', value: 'Grid' },
  { type: 'el', label: 'Promotion', value: 'Promotion' },
  { type: 'el', label: 'FolderOpened', value: 'FolderOpened' },
  { type: 'el', label: 'Tickets', value: 'Tickets' },
  { type: 'el', label: 'FirstAidKit', value: 'FirstAidKit' },
  { type: 'el', label: 'Platform', value: 'Platform' },
  { type: 'el', label: 'BellFilled', value: 'BellFilled' },
  { type: 'el', label: 'Printer', value: 'Printer' },
  { type: 'el', label: 'Phone', value: 'Phone' },
  { type: 'image', value: 'avatar', value: './image/avatar/Avatar.jpg' }, //图片
  { type: 'iconfont', label: 'sy', value: 'icon-shouye' },
  { type: 'iconfont', label: 'sy', value: 'icon-yingyongguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-yonghuguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujuguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujuzhili' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhusuoyinfuwu' },
  { type: 'iconfont', label: 'sy', value: 'icon-linchuangshujuzhongxin' },
  { type: 'iconfont', label: 'sy', value: 'icon-fuwuzongxian' },
  { type: 'iconfont', label: 'sy', value: 'icon-gongxiangwendang' },
  { type: 'iconfont', label: 'sy', value: 'icon-yunyingshujuzhongxin' },
  { type: 'iconfont', label: 'sy', value: 'icon-sanjigongliyiyuanjixiaokaohe' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhinengfenxipingtai' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujubiduigongju' },
  { type: 'iconfont', label: 'sy', value: 'icon-zujianweihu' },
  { type: 'iconfont', label: 'sy', value: 'icon-shitupeizhi' },
  { type: 'iconfont', label: 'sy', value: 'icon-gongzuoliuweihu' },
  { type: 'iconfont', label: 'sy', value: 'icon-jiaoseguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-yonghuweihu' },
  { type: 'iconfont', label: 'sy', value: 'icon-yonghushezhi' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhushuju' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujujiguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujujiyingshe' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujuyuanguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhengshuguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-renwuguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-chouqujiankong' },
  { type: 'iconfont', label: 'sy', value: 'icon-rizhijilu' },
  { type: 'iconfont', label: 'sy', value: 'icon-shiti' },
  { type: 'iconfont', label: 'sy', value: 'icon-jiaochasuoyinguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhusuoyinguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-qianzaizhongfujiluguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-dingyueguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-lishijilu' },
  { type: 'iconfont', label: 'sy', value: 'icon-hebingjiluliebiao' },
  { type: 'iconfont', label: 'sy', value: 'icon-zuzhiguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujumoxingguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujuliulan' },
  { type: 'iconfont', label: 'sy', value: 'icon-xiaoyanqiguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-yewuxiaoyanchajianguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujushuxingguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-rizhiguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-jigouguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-liuchengguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-zujianguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-ziyuanguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-yuanmaguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-xiaoxichaxun' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujuzhiyu' },
  { type: 'iconfont', label: 'sy', value: 'icon-fuwujiankong' },
  { type: 'iconfont', label: 'sy', value: 'icon-liuchengdomo' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhiyuguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-OIDguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujuyuanmulu' },
  { type: 'iconfont', label: 'sy', value: 'icon-dianzibinglishujuji' },
  { type: 'iconfont', label: 'sy', value: 'icon-dianzibinglishujuyuan' },
  { type: 'iconfont', label: 'sy', value: 'icon-wendangyingsheguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-gongxiangwendangliulanqi' },
  { type: 'iconfont', label: 'sy', value: 'icon-gongxiangwendang-dingyueguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujujiliulanqi' },
  { type: 'iconfont', label: 'sy', value: 'icon-dapingzhanshi' },
  { type: 'iconfont', label: 'sy', value: 'icon-dangrijiance' },
  { type: 'iconfont', label: 'sy', value: 'icon-Echartszujian' },
  { type: 'iconfont', label: 'sy', value: 'icon-tongjibaobiao' },
  { type: 'iconfont', label: 'sy', value: 'icon-guanlizhuanti' },
  { type: 'iconfont', label: 'sy', value: 'icon-jiashicang' },
  { type: 'iconfont', label: 'sy', value: 'icon-menzhenzhibiaofenxi' },
  { type: 'iconfont', label: 'sy', value: 'icon-menzhenguanlizhuanti' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhuyuanzhibiaofenxi' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhuyuanguanlizhuanti' },
  { type: 'iconfont', label: 'sy', value: 'icon-kaohebiaozhunguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhibiaoweihu' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhibiaoshujutianbao' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhibiaoliulan' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhibiaoziping' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhibiaohuizong' },
  { type: 'iconfont', label: 'sy', value: 'icon-tuxingguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhibiaoguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujutubiao' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujuyuan' },
  { type: 'iconfont', label: 'sy', value: 'icon-kanbanguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujukuguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-jiaobenguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhihangjilu' },
  { type: 'iconfont', label: 'sy', value: 'icon-zhushujudingyue' },
  { type: 'iconfont', label: 'sy', value: 'icon-jibingzhenduanguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shuyuzidianduizhao' },
  { type: 'iconfont', label: 'sy', value: 'icon-dingyuefenfajilu' },
  { type: 'iconfont', label: 'sy', value: 'icon-zuzhigangweiguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shoufeixiangmuguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-a-7zuzhijigouguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-a-8zuzhibumenguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-a-9zuzhirenyuan' },
  { type: 'iconfont', label: 'sy', value: 'icon-a-10-zuzhizhiweiguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-a-2linchuangshuyu' },
  { type: 'iconfont', label: 'sy', value: 'icon-a-4shoushucaozuoguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-a-6jichuzidianguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-a-6jichuzidianguanli1' },
  { type: 'iconfont', label: 'sy', value: 'icon-yixueshuyuguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-yaopinshujuguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-weishengcailiaoguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-shujudingyueyufenfa' },
  { type: 'iconfont', label: 'sy', value: 'icon-zuzhirenyuan' },
  { type: 'iconfont', label: 'sy', value: 'icon-zuzhigangwei' },
  { type: 'iconfont', label: 'sy', value: 'icon-shuyuguanli' },
  { type: 'iconfont', label: 'sy', value: 'icon-keshibumen' },
  { type: 'iconfont', label: 'sy', value: 'icon-zuzhizhiwei' },
  { type: 'iconfont', label: 'sy', value: 'icon-dingyuejilu' },
  { type: 'iconfont', label: 'sy', value: 'icon-zuzhijigou' },
]

// 登录页面配置
APP_GLOBAL.LOGIN = ''

//应用地址--开发
APP_GLOBAL.ENV = {}
APP_GLOBAL.ENV.DEV = {
  'basis--i-context': 'http://10.8.0.162:3080/',
  'demo--i-test': 'http://10.8.0.162:3081/',
  'i-nhp-web': 'http://10.8.0.162:3087/',
  'ci-web': 'http://10.8.0.162:3066/',
  'msc-data-core-web': 'http://10.8.0.162:3089/'
}
//应用地址--发布
APP_GLOBAL.ENV.PRO = {
  'basis--i-context': 'http://localhost:4004/',
  'demo--i-test': 'http://localhost:4005/',
  'i-nhp-web': 'http://192.168.110.90/dev/webapp/i-nhp-web/',
  'i-nhp': 'http://10.8.0.110:7000/nhp-esb/',
  'i-epc': 'http://192.168.110.90/dev/webapp/i-epc/',
  'msc-data-core-web': 'http://192.168.110.90/dev/webapp/msc-data-core-web/',
  'i-rec-web': 'http://192.168.110.90/dev/webapp/i-rec-web/',
  'i-hos-base': 'http://192.168.110.90/dev/webapp/i-hos-base/',
  'i-portal-web': 'http://192.168.110.90/dev/webapp/i-portal-web/',
  'i-emr': 'http://192.168.110.90/dev/webapp/i-emr/',
  'i-openform-web': 'http://192.168.110.90/dev/webapp/i-openform-web/',

}
//注册全局方法
APP_GLOBAL.FUNC = {}

// 打印机名称
APP_GLOBAL.PRINT_NAME = {
  P_HS: 'HS-C180', // 小票打印机
  P_DL: 'DL-730K', // 三联纸打印机
  P_DZ: 'DZ-730K', // 贴纸打印机（如：滴住单，瓶签） [小型的：纸张尺寸一般为：50mm*25mm]
  P_DZ_N: 'DZ-730K-N', // 贴纸打印机（如：滴住单，瓶签）[大型的：纸张尺寸一般为：65mm*40mm]
  P_DM: 'DM-730K', // 腕带类型打印机（如：住院成人腕带）
  P_DA4: 'DA4-730K', // A4打印机
  P_DA5: 'DA5-730K', // A5打印机
}
