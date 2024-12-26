### 打印说明

 <div style="padding: 0 30px">
    <h4 style="color: #0a7bf4"
      >注意：单页打印，多页打印，多任务打印等等情况使用规则一样， 主要根据" 传的数据 和 选择的模板 "不同而定</h4
    >
    <br />
    <br />
    <div>
      <h4>1、可以打开封装的打印lodop.js 查看如何进行判断打印， 需要传的参数<b>（不可修改此文件）</b>：</h4>
      <div class="ml">
        <p>lodop.js 封装放在项目的src——>utils——>lodop文件当中。</p>
        <ul>
          <li><b>content:</b> 打印的内容，打印名称以及打印纸张配置</li>
          <li><b>printType:</b> 直接打印还是打印预览</li>
          <li
            ><b>isManyTask:</b> 判断是单任务/单任务多页，还是多任务; 参数为布尔值，可以不传，不传或者false全部走多任务，
            true走单任务及单任务多页
            <p
              >注意：传不传并不影响去执行打印， 主要是为了打印预览， 单任务多页预览可以预览下一页的内容，
              多任务是不支持预览第二个打印的内容，只可预览第一个打印的内容！</p
            >
          </li>
        </ul>
        <p><b>两个参数的具体参数说明见lodop.js中具体的说明</b></p>
        <img src="./assets/design/1.png" style="width: 380px; height: auto" alt="" />
      </div>
    </div>
    <br />
    <br />
    <div>
      <h4>2、打印方法主要分为以下几类:</h4>
      <ul>
        <li>选择拖拽的模拟板进行模板打印。</li>
        <li>写静态模板打印。</li>
        <li>将元素转换成图片打印（这种打印方式清晰度不高，但不影响打印效果查看）。</li>
        <li>直接打印图片（base64图片打印）。</li>
      </ul>
      <br />
      <div class="ml">
        <h4>2.1、选择拖拽的模拟板进行模板打印</h4>
        <div class="ml">
          <h4>2.1.1、单页，单任务打印</h4>
          <h5 style="padding: 5px 0">例如：</h5>
          <div class="box">
            <p class="tr pa_r">template</p>
            <img src="./assets/design/2.png" style="width: 750px; height: auto" alt="" />
          </div>
          <ul>
            <li><b>ref：</b>取DOM元素或组件Vue实例， ref属性不可变; 值自定义。</li>
            <li><b>form：</b> 给打印组件传递的数据， form属性不可变; 值自定义。</li>
            <li><b>v-if：</b> 控制组件的创建和销毁（通过赋的值来自行判断; 值自定义。</li>
            <li><b>printTemplateCode：</b>需要调用打印模板的名字 printTemplateCode属性不可变; 值自定义(根据要使用的模板)。</li>
          </ul>
          <br />
          <div class="box">
            <p class="tr pa_r">script</p>
            <img src="./assets/design/3.png" style="width: 600px; height: auto" alt="" />
          </div>
        </div>
        <br />
        <div class="ml">
          <h4>2.1.2、多页，多任务打印</h4>
          <h5 style="padding: 5px 0">例如：</h5>
          <div class="box">
            <p class="tr pa_r">template</p>
            <img src="./assets/design/4.png" style="width: 700px; height: auto" alt="" />
          </div>
          <ul>
            <li><b>ref：</b>取DOM元素或组件Vue实例， ref属性不可变; 值自定义。</li>
            <li><b>form：</b> 给打印组件传递的数据， form属性不可变; 值自定义。</li>
            <li><b>v-if：</b> 控制组件的创建和销毁（通过赋的值来自行判断; 值自定义。</li>
            <li><b>printTemplateCode：</b>需要调用打印模板的名字 printTemplateCode属性不可变; 值自定义(根据要使用的模板)。</li>
          </ul>
          <br />
          <div class="box">
            <p class="tr pa_r">script</p>
            <img src="./assets/design/5.png" style="width: 600px; height: auto" alt="" />
          </div>
        </div>
        <br />
        <div class="ml">
          <h4>2.1.3、单页、多页，单任务，多任务打印注意事项:</h4>
          <h5 style="padding: 5px 0">(1)、调用方法的区别：</h5>
          <div class="box">
            <p class="tr pa_r">script</p>
            <img src="./assets/design/6.png" style="width: 410px; height: auto" alt="" />
          </div>
          <br />
          <h5 style="padding: 5px 0">(2)、打印完成销毁之前打印渲染的组件：</h5>
          <div class="ml">
            <p>主要是因为有缓存，反正后面打印的内容还是之前的内容</p>
          </div>
          <div class="box">
            <p class="tr pa_r">script</p>
            <img src="./assets/design/7.png" style="width: 420px; height: auto" alt="" />
          </div>
          <ul>
            <li>以上画框两种都可， 在使用过程中，根据测试实际使用为准</li>
          </ul>
          <br />
          <h5 style="padding: 5px 0"
            >(3)、打印的组件一般是隐藏不可见的，可以使用一个div包起，并设置style={display:'none'}, 以多页，多任务为例：</h5
          >
          <div class="box">
            <p class="tr pa_r">template</p>
            <img src="./assets/design/8.png" style="width: 750px; height: auto" alt="" />
          </div>
          <br />
          <h5 style="padding: 5px 0">(4)、在处理数据的时候，字段一定要与拖拽的模板中的组件设置的字段相对应； 此处以表格为例：</h5>
          <div class="box">
            <p class="tr pa_r">script</p>
            <img src="./assets/design/9.png" style="width: 500px; height: auto" alt="" />
            <img src="./assets/design/10.png" style="width: 310px; height: auto" alt="" />
          </div>
        </div>
      </div>
      <br />
      <br />
      <div class="ml">
        <h4>2.2、写静态模板打印</h4>
        <div class="ml">
          <p
            >写静态模板打印, 是因为有些拖拽打印设计无法满足，需要特殊处理的打印模板，根据需求自定义元素和样式，
            模板中自定义绑定后端传的字段</p
          >
          <h5 style="padding: 5px 0">例如：</h5>
          <p>写静态模板打印统一存放的位置： src——>components——>v_designer——>v-htmlModuls</p>
          <img src="./assets/design/11.png" style="width: 380px; height: auto" alt="" />
          <p><b>写静态模板打印使用如下：</b></p>
          <p><b>2.2.1、自定义书写静态打印模板</b></p>
          <div class="box">
            <p class="tr pa_r">template</p>
            <img src="./assets/design/12.png" style="width: 680px; height: auto" alt="" />
          </div>
          <p><b>2.2.2、调用自定义书写静态打印模板</b></p>
          <div class="box">
            <p class="tr pa_r">template</p>
            <img src="./assets/design/13.png" style="width: 500px; height: auto" alt="" />
          </div>
          <p><b>2.2.3、处理数据以及调用打印方法</b></p>
          <div class="box">
            <p class="tr pa_r">script</p>
            <img src="./assets/design/14.png" style="width: 800px; height: auto" alt="" />
          </div>
          <p><b>可以调用公共方法(printConfig)传参来进行处理</b></p>
          <div class="box">
            <img src="./assets/design/26.png" style="width: 530px; height: auto" alt="" />
            <img src="./assets/design/27.png" style="width: 830px; height: auto" alt="" />
          </div>
          <br />
          <p><b>2.2.4、静态模板多页，多任务的打印(根据以上静态模板为例)</b></p>
          <div class="box">
            <p class="tr pa_r">template</p>
            <img src="./assets/design/13_2.png" style="width: 815px; height: auto" alt="" />
          </div>
          <div class="box" style="margin-top: 5px">
            <p class="tr pa_r">script</p>
            <img src="./assets/design/14_2.png" style="width: 635px; height: auto" alt="" />
          </div>
        </div>
      </div>
      <br />
      <br />
      <div class="ml">
        <h4>2.3、将元素转换成图片打印</h4>
        <div class="ml">
          <div class="box">
            <p class="tr pa_r">template</p>
            <img src="./assets/design/15.png" style="width: 470px; height: auto" alt="" />
          </div>
          <br />
          <div class="box">
            <p class="tr pa_r">script</p>
            <img src="./assets/design/16.png" style="width: 750px; height: auto" alt="" />
          </div>
          <p>
          <b>2.3.1、元素转换成图片多页，多任务的打印(参考静态模板多页，多任务打印最后处理完成之后，获取打印的模板，设置打印的参数，调用打印方法这一步骤)</b>
          </p
          >
        </div>
      </div>
      <br />
      <br />
      <div class="ml">
        <h4>2.4、直接打印base64图片</h4>
        <div class="ml">
          <div class="box">
            <p class="tr pa_r">template</p>
            <img src="./assets/design/15.png" style="width: 470px; height: auto" alt="" />
          </div>
          <br />
          <div class="box">
            <p class="tr pa_r">script</p>
            <img src="./assets/design/17.png" style="width: 750px; height: auto" alt="" />
          </div>
          <p
            ><b
              >2.4.1、直接打印base64图片多页，多任务的打印(参考静态模板多页，多任务打印最后处理完成之后，获取打印的模板，设置打印的参数，调用打印方法这一步骤)</b
            ></p
          >
        </div>
      </div>
    </div>
    <br />
    <br />
    <div>
      <h4>3、打印后的回调返回值以及如何在调用打印组件使用返回的回调值:</h4>
      <div class="ml">
        <img src="./assets/design/22.png" style="width: 570px; height: auto" alt="" />
      </div>
    </div>
    <br />
    <br />
    <div>
      <h4>4、在表格或者无框表格后追打指定内容:</h4>
      <div class="ml">
        <p
          >因为打印模板拖拽组件是定位的， 如果在表格后面放内容， 表格高度过高，就会挡住， 所以针对特殊情况做的处理，
          操作案例如下：</p
        >
        <img src="./assets/design/23.png" style="width: 380px; height: auto" alt="" />
        <img src="./assets/design/24.png" style="width: 960px; height: auto" alt="" />
        <ul>
          <li> <b>isExtraParams</b> ——表示"判断额外增加的数据是不是需要在表格后打印，<b> 必传, 值为true</b>"</li>
          <li> <b>val</b> ——表示"要在表格后打印的内容，放在 val 对象里面， 里面的字段自己定义"</li>
        </ul>
      </div>
    </div>
    <br />
    <br />
    <div>
      <h4>5、电脑分辨率不一致所导致的问题，在调用打印之前的处理方式:</h4>
      <div class="ml">
        <img src="./assets/design/25.png" style="width: 1200px; height: auto" alt="" />
      </div>
    </div>
    <br />
    <br />
    <div>
      <h4>6、遇到打印错误的应该如何调试:</h4>
      <div class="ml">
        <h4>6.1、打印模板的样式或者打印内容为空，打印预览为空</h4>
        <h4>调试方法：</h4>
        <div class="ml">
          <p
            >先停止调用打印的方法，把打印的模板显示出来，在页面中查看渲染出来的页面是否正确，然后根据实际情况设置样式或者绑定内容</p
          >
          <p>注意：</p>
          <p
            >1、情况1：若渲染出来的页面正确，就要查看渲染页面出来和调用打印执行方法的先后顺序，如果页面还未渲染出来就执行了打印方法，则会导致打印出来内容为空，此时可在调用打印<b>onPrint</b>方法增加延迟调用的时间</p
          >
          <p
            >2、情况2：查看自己在处理数据的时候，所有数据的字段是否与拖拽模板设置的绑定字段相对应，表格和无框表格，列表尤其注意查看表格和无框表格，列表的字段是否相对应</p
          >
          <p>注意：</p>
          <p
            >调试的时候可以用打印预览，不要直接打印，把<b>onPrint</b>方法的参数设置为：<b>printPreview</b>，
            预览没有什么问题，根据实际需求情况直接打印或者打印预览。
          </p>
        </div>
        <br />
        <h4>6.2、以上6.1确认无误之后，打印无反应</h4>
        <h4>调试方法：</h4>
        <div class="ml">
          <p>F12查看浏览器控制台有以下报错：</p>
          <img src="./assets/design/18.png" style="width: 540px; height: auto" alt="" />
          <p>若报此错， 一般有两种原因：</p>
          <p>1、说明在打印获取打印元素的时候，已经把打印元素给销毁了， 此时在自己调用打印方法来做处理</p>
          <div class="ml">
            <img src="./assets/design/7.png" style="width: 420px; height: auto" alt="" />
            <p>1、情况1：如果设置了visible为false，取消对visible设置为false， 测试一下。</p>
            <p>2、情况2：取消对data重新赋值为空对象或者空数组</p>
            <p>3、情况3：注释整个销毁之前打印渲染的组件的setTimeout</p>
            <p>可以通过以上3种情况进行调试修改， 或者根据自己的方法处理，正确即可</p>
          </div>
          <p
            >2、自己写的代码不规范或者代码出有错误的地方(比如：代码应该英文符, 但写成中文符)， 如果没有报错，
            可以查看控制台的警告代码！！</p
          >
        </div>
        <br />
        <h4>6.3、以上6.1， 6.2确认都没有问题，打印还是无反应</h4>
        <h4>调试方法：</h4>
        <div class="ml">
          <p>F12查看浏览器控制台有以下提示：</p>
          <img src="./assets/design/19.png" style="width: 510px; height: auto" alt="" />
          <p>若有该提示， 说明打印是没有问题的，需要从以下来分析处理, 双击进入代码，控制台打断点：</p>
          <p><b>本地代码：</b></p>
          <img src="./assets/design/20.png" style="width: 420px; height: auto" alt="" />
          <p><b>打包发布到服务起上的代码：</b></p>
          <img src="./assets/design/21.png" style="width: 420px; height: auto" alt="" />
          <p
            >1、查看以上信息，如果信息没有，说明没有传值过来，
            则需要在自己本地查看一下调用打印方法的时候传的参数（也可按6.1的方法调试）</p
          >
          <p
            >2、如果数据有， 则查看打印机的名称和本地是否对应，
            打印机是否处于工作状态，打印机的任务列中是否有任务，然后根据情况做处理</p
          >
          <p>注意：</p>
          <p
            >如果打印预览查看也无误，代码执行无误，打印机也被唤起，则与开发无关，需要查看打印机哪里出现问题或者换模板配置的相同类型的打印机类型。</p
          >
        </div>
        <br />
        <h4>6.4、遇到打印内容不对， 还是之前的内容</h4>
        <h4>调试方法：</h4>
        <div class="ml">
          <p>1、引入打印组件的通过<b>v-if</b>来判断渲染和销毁， 打印成功时候，再销毁组件</p>
          <p>2、打印成功时候，清空打印的数据</p>
        </div>
        <br />
      </div>
    </div>
  </div>

### 静态模板编写

**lodop 打印时不会引入页面所有 css 样式，只会引入 v-htmlModules.scss**

> 静态模版编写在 `components/v_designer/v-htmlModuls/` 目录下，静态模板中写 css 样式，可以写在`html`标签上，如果需要独立写，不要写在 `<style></style>`标签内，需要写在 `components/v_designer/style/v-htmlModules.scss` 中。

### lodop 调试查看源码

#### 如何查看 lodop 渲染后的 html

lodop 方法中新增了 `printDesign` 设计模式，模板设计方法，

```javascript
print lodopFn(printDomArr, 'printDesign')
```

调用该方法会弹出模板设计模式，进入打印设计之后，用鼠标双击对象会弹出属性窗口（也可右键-设置属性），也点击鼠标弹出设置属性，在该窗口中就能找到该对象的超文本 html 代码在模板设计中，

![Alt Text](./assets/design/95EC8F341161.png)

可以查看当前页面在 lodop 渲染后的最终代码，拷贝该代码新建一个 **html** 文件，用 ie 浏览器打开可以看模板渲染的最终样式，可以根据浏览器上的渲染结果调整样式，页面的兼容性问题

[如何在本地 Edge 打开 ie 调试](https://support.microsoft.com/zh-cn/microsoft-edge/microsoft-edge-%E4%B8%AD%E7%9A%84-internet-explorer-%E6%A8%A1%E5%BC%8F-6604162f-e38a-48b2-acd2-682dbac6f0de)

#### Lodop 打印 html 超文本，还需要注意

使用 Lodop 打印 html 超文本，还需要注意：

1. css 样式等尽量使用 pt 等绝对单位，不使用 px 等相对单位，避免分辨率的影响
2. 系统和浏览器不要设置缩放，例如 控制板面-显示里设置缩放。
3. 因浏览器版本不同遵循的 html 标准不同，造成某些标签属性显示有差异，尽量避免使用有差异的属性，尽量使用各浏览器无歧义的通用的 html css js，Lodop 是基于本机 ie 引擎进行解析渲染的，不要用本机 ie 不支持的 html css js ，遇到问题可重置 ie 浏览器试试
4. 可尝试把 ADD_PRINT_HTM（普通模式）换成 ADD_PRINT_HTML(图形模式）试试，ADD_PRINT_HTML(图形模式）一般能比普通模式较好的还原页面样式，图形模式输出超文本可能造成清晰度比普通模式略低，一般适合高精度的打印机。
