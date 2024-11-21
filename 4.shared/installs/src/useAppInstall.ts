import utils from '@e-hci/shared--utils'
import VModule from '@e-hci/shared--modules'

import { VTitle as UnivTitle, VForm as MForm, VTable as MTable, VMain } from '@e-hci/shared--modules'

//提供自动注册
export default {
  install: (app: App) => {
    app.use(VModule)
    app.use(utils)
    app.component('MTable', MTable)
    app.component('MForm', MForm)
    app.component('Main', VMain)
    app.component('UnivTitle', UnivTitle)
    // app.config.globalProperties['$util'] = util
  },
}
