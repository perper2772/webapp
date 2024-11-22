import utils from '@e-hit/shared--utils'
import VModule from '@e-hit/shared--modules'

import { VTitle as UnivTitle, VForm as MForm, VTable as MTable, VMain } from '@e-hit/shared--modules'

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
