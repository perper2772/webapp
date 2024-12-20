import { values } from 'lodash'

/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-19 17:55:49
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-20 10:00:23
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\mock\tableSimulation.ts
 * @Description: 表格模拟数据
 */
const tableSimulation = {
  /* table */
  type: 'table',
  value: '',
  tableData: [
    /* tr */
    {
      line: 1,
      height: 20,
      inline: [
        /* td */
        {
          style: 'bias', //bias 正斜线 bias_reverse 反斜线 vertical 竖线 horizontal 横线 none 无
          serial: '1',
          value: '1',
          width: 20,
          interiorcasing: [
            //style不为 none，情况，自动增加对应数组对象数量
            {
              serial: '1',
              //表格内块文字
              writing: [
                {
                  value: '数',
                  fontSize: 24,
                  fontFamily: 'SimSun',
                },
                {
                  value: '字',
                  fontSize: 24,
                  fontFamily: 'SimSun',
                },
              ],
            },
            {
              serial: '2',
              writing: [
                {
                  value: '数',
                  fontSize: 24,
                  fontFamily: 'SimSun',
                },
                {
                  value: '字',
                  fontSize: 24,
                  fontFamily: 'SimSun',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
