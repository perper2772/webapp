import { Transform } from '@antv/x6-plugin-transform'
import { NODE_HEIGHT, NODE_WIDTH } from '../constant'
import { History } from '@antv/x6-plugin-history'
import { Selection } from '@antv/x6-plugin-selection'
import { Keyboard } from '@antv/x6-plugin-keyboard'
import { Clipboard } from '@antv/x6-plugin-clipboard'
import { Snapline } from '@antv/x6-plugin-snapline'
import { Graph } from '@antv/x6'

export const registerUse = (flowGraph: Graph) => {
  flowGraph
    .use(
      new Snapline({
        enabled: true,
        sharp: true,
      })
    )
    .use(new Keyboard())
    .use(
      new Clipboard({
        enabled: true,
      })
    )
    .use(
      new Selection({
        enabled: true,
        multiple: true,
        rubberband: false,
        movable: true,
        showNodeSelectionBox: false,
      })
    )
    .use(
      new History({
        enabled: true,
      })
    )
    .use(
      new Transform({
        resizing: {
          enabled: true,
          minWidth: NODE_WIDTH,
          minHeight: NODE_HEIGHT,
          orthogonal: false,
          restrict: true,
          preserveAspectRatio: false,
        },
      })
    )

  /*
        flowGraph.use(
          new Scroller({
            enabled: true,
            pageVisible: false,
            pageBreak: false,
            pannable: true,
          }),
        )
          */
  /*
        flowGraph.use(
          new MiniMap({
            container: document.getElementById('minimap'),
          }),
        )
          */
}
