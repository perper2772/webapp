import { App } from 'vue'
import { MA_INIT_MAIN } from '@e-hit/shared--hooks/src/use-microapp'

export default function install(app: App) {
  MA_INIT_MAIN()
}
