import { h, ref } from 'vue'
import { computedLayout } from '../display/computedLayout'

export const aaa = ({ is }) => {
  console.log('aaaaaaaa', is)

  
  const input = ref('Hello World')
  return <>
    {/* <div class={computedLayout} style={ height: state.data.showLabel == 'Y' ? 'calc(100% - 24px)' : '100%' }> */}
      {input.value}
    {/* </div> */}
  </>
}
