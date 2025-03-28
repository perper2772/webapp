export default {
  sharedMethod() {
    console.log('这是一个共享方法')
  },
  method() {
    aaaaaaaa: () => {
      console.log(222222222)
    }
  },
  setup() {
    const Goods = () => {
      console.log(3333333333333)
    }

    return {
      Goods,
    }
  },
}
