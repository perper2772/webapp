import { withInstall } from '@e-hci/shared--utils'

// import hydrograph from './src/Hydrograph.vue'
import figureCard from './src/FigureCard.vue'
import hexagonA from './src/HexagonA.vue'
import hexagonB from './src/HexagonA.vue'
import rectangleA from './src/RectangleA.vue'

// export const Hydrograph = withInstall(hydrograph) // 打包文档会报错
export const FigureCard = withInstall(figureCard)
export const HexagonA = withInstall(hexagonA)
export const HexagonB = withInstall(hexagonB)
export const RectangleA = withInstall(rectangleA)

export default FigureCard
