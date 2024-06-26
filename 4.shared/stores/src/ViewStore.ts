import { defineStore } from 'pinia';
declare module 'pinia' {
    export interface DefineStoreOptionsBase<S, Store> { 
        persist?: {
            [key: string]: any
      }
    }
}
export const useViewStore = defineStore({
    // id 是必填的，并且所有 Store 中唯一。因为Pinia会将它在devtools显示
    id: 'ViewStore',
    persist: {
        enabled: false
    },
    state: () => ({
        TabViews: [] as any[],// 应用内页签
        WinViews:[] as any[],// 应用内窗口
        BroViews:[] as any[],//新弹出窗口
        activeMap:{},
        menuAry:[],
        menuTree:[],
        menuKV:{},
        modules:{},
    }),
    getters: {
       
    },
    actions: {
        CLEAR_VIEWS:function(){
            this.TabViews=[];
            this.WinViews=[];
            this.BroViews=[];
            this.activeMap={};
            this.menuKV={};
            this.menuAry=[];
            this.menuTree=[];
            //this.modules={};
            return new Promise((resolve) => {
                resolve(true)
            })
        },
        SET_MENU:function(menuAry:any){
            this.menuAry=menuAry;
        },
        SET_TREE:function(menuTree:any){
            this.menuTree=menuTree;
        },
        GET_MENU:function(){
            return this.menuAry;
        },
        GET_TREE:function(){
            return this.menuTree;
        },
        SET_KV:function(menuKV:any){
            this.menuKV=menuKV;
        },
        GET_KV:function():any{
            return this.menuKV;
        },
        SET_ACT:function(map:any){
            this.activeMap=map;
        },
        GET_ACT:function():any{
            return this.activeMap;
        },
        GET_MODULES:function():any{
            return this.modules;
        },
        CACHE_MODULES(modules:any){
            this.modules={...this.modules,...modules};
        },
        GET_TAB_VIEWS:function():any{
            return this.TabViews;
        },
        ADD_TAB_VIEWS:function(view:any){
            if (this.TabViews.some((v:any) => v.path === view.path)) return
            this.TabViews.push(view)
        },
        DEL_TAB_VIEWS:function(view:any){
            for (const [i, v] of this.TabViews.entries()) {
                if (v.path === view.path) {
                  this.TabViews.splice(i, 1)
                  break
                }
            }
            return new Promise((resolve) => {
                resolve(this.TabViews)
            })
        },
        ADD_WIN_VIEWS:function(view:any){
            if (this.WinViews.some((v:any) => v.path === view.path)) return
            this.WinViews.push(view)
        },
        GET_WIN_VIEWS:function():any{
            return this.WinViews;
        },
        DEL_WIN_VIEWS:function(view:any){
            for (const [i, v] of this.WinViews.entries()) {
                if (v.path === view.path) {
                  this.WinViews.splice(i, 1)
                  break
                }
            }
            return new Promise((resolve) => {
                resolve(this.WinViews)
            })
        },
        ADD_BRO_VIEWS:function(view:any){
            if (this.BroViews.some((v:any) => v.path === view.path)) return
            this.BroViews.push(view)
        },
        GET_BRO_VIEWS:function():any{
            return this.BroViews;
        },
        DEL_BRO_VIEWS:function(view:any){
            for (const [i, v] of this.BroViews.entries()) {
                if (v.path === view.path) {
                  this.BroViews.splice(i, 1)
                  break
                }
            }
            return new Promise((resolve) => {
                resolve(this.BroViews)
            })
        },
        DEL_ALL_VIEWS:function(){
            this.TabViews=[];
            this.WinViews=[];
            this.BroViews=[];
        },
        DEL_OTHERS_VIEWS:function(view:any){
            for (const [i, v] of this.TabViews.entries()) {
              if (v.path === view.path) {
                this.TabViews = this.TabViews.slice(i, i + 1)
                break
              }
            }
            return new Promise((resolve) => {
                resolve(this.TabViews)
            })
        },
    }
})