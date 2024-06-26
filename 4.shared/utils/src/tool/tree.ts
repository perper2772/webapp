
interface KeyValue<T = any> {
  [key: string]: T;
}
export const conv2Tree= (data:any, id:string = 'id', pid:string = 'pid',root='') => {
    if (!id) return console.warn('convert2Tree方法需要传入数据id')
    if (!pid) return console.warn('convert2Tree方法需要传入数据pid')
    let cache:any = {}
    data.forEach((item:any) => {
            item.children = []
            if(item[id]){
              cache[item[id]] = item
            }
    })
    return data.filter((item:any) => {
            if (item[pid] && item[pid] !== root) {
                    if(item[pid] && cache[item[pid]]) cache[item[pid]].children.push(item)
                    return false
            }
            return true
    })
}

export const tree2List=(tree:any, arr:any = []) => {
  tree.map((item :KeyValue) => {
    if (item.children) {
      arr.push(...tree2List(item.children));
      delete item.children;
    }
    arr.push(item);
  });
  // 返回结果
  return arr;
};

export const filterTree=({
  value,
  data,
  prop,
  filter,
  filterXor,
  children,
  visible,
  filterChildren = true,
  callback
}:KeyValue) => {
  // 默认赋值
  visible = visible || 'visible'
  children = children || 'children'
  prop = prop || 'text'

  const filterNodeMethod = function (value:any, data:any) {
    if (!value) {
      return true
    }
    let flag = (data[prop] || '').indexOf(value) !== -1
    return filterXor ? !flag : flag
  }

  const traverse = function (node:any) {
    const childNodes = node[children] || []

    childNodes.forEach((child:any) => {
      callback && callback(child)
      child[visible] =
        (!node.root && !filterChildren && node[visible]) ||
        filterNodeMethod.call(child, value, child, prop)
      traverse(child)
    })

    if (!node[visible] && childNodes.length) {
      let allHidden = true
      allHidden = !childNodes.some((child:any) => child[visible])

      node[visible] = allHidden === false
    }
    if (!value) {

    }
  }
  let totalData:any = {
    root: true
  }
  totalData[children] = data
  traverse(totalData)

  if (filter) {
    let copyData = data.slice()
    let filterHandle = (filterData:any) => {
      return filterData.filter((item:any, index:any) => {
        if (item[visible]) {
          if (item[children]) {
            item[children] = filterHandle(item[children])
          }
          return true
        }
        return false
      })
    }
    return filterHandle(copyData)
  }
}
