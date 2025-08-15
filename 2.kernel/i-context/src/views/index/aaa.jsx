import { h } from 'vue'

export const aaa = ({ is }) => {
  console.log('aaaaaaaa', is)

  return <> {h(is, { name: 'aaafffff' })} </>
}
