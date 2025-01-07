<template>
    <div class="Wedit" style="width: 100%;">
        <div :type="module.type" name="editors" id="editors"> </div>
    </div>
</template>

<script>
import { defineComponent, getCurrentInstance, onMounted, ref } from 'vue'
import merge from 'deepmerge'
import E from "wangeditor";
export default defineComponent({
    name: 'v_editor',
    props: {
        module: {
            type: Object,
            default: null,
        },
    },
    components: {},
    setup(props, context) {
        const { proxy } = getCurrentInstance();
        const _this = proxy;
        const editors = ref();
        const initConfig = {

        }
        const wangeditor = () => {
            editors.value = new E("#editors");
            editors.value.config.uploadImgShowBase64 = true;
            editors.value.config.onchangeTimeout = 400;

            editors.value.config.customAlert = (err) => {
                console.log(err);
            };

            editors.value.customConfig = editors.value.customConfig
                ? editors.value.customConfig
                : editors.value.config;

            editors.value.customConfig.onchange = (html) => {
                console.log(html);
            };
            //以下为新增
            const menuItem = [
                //工具栏里有哪些工具
                "head",
                "bold",
                "fontSize",
                "fontName",
                "italic",
                "underline",
                "indent",
                "lineHeight",
                "foreColor",
                "backColor",
                "link",
                "list",
                "justify",
                "image",
            ];

            editors.value.config.menus = [...menuItem]; /* 应用设置好的工具栏 */
            editors.value.config.fontNames = [
    /* 字体工具提供哪些字体? */ "黑体",
                "仿宋",
                "楷体",
                "标楷体",
                "华文仿宋",
                "华文楷体",
                "宋体",
                "微软雅黑",
            ];
            editors.value.config.height = 245; //你可能发现这个编辑器是没法用样式调高度的?
            //新增至此
            editors.value.create();
            editors.value.txt.html(_this.module.options.defaultValue);
        };
        const Initializer = function () {
            if (_this.module.options) {
                _this.module.options = merge(initConfig, _this.module.options) //Object.assign(_this.options,_this.module.options)
            }
        }
        const focus = () => {
            eval(_this.module.options.event['focus'])
        }
        const change = () => {
            eval(_this.module.options.event['change'])
        }
        const blur = () => {
            eval(_this.module.options.event['blur'])
        }
        // setTimeout(() => {
        //             wangeditor();
        //         }, 100)
        // Initializer()
        onMounted(() => {
            Initializer();
            wangeditor();
        });
        return {
            focus,
            change,
            blur,
            // ...toRefs(state),
        }
    },
})
</script>
<style lang="scss" scoped>

:deep(.w-e-menu) {
    z-index: 2 !important;
}

:deep(.w-e-toolbar) {
    z-index: 2 !important;
}
:deep(.w-e-text-container) {
    z-index: 2 !important;
}
</style>


