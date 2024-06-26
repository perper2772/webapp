import { defineStore } from 'pinia';
interface GLOBAL {
    [key: string]: any
}

declare module 'pinia' {
    export interface DefineStoreOptionsBase<S, Store> { 
        persist?: {
            [key: string]: any
      }
    }
}

export const useGlobalStore = defineStore({
    id:'GlobalStore', 
    persist: {
        enabled: true,
        strategies: [
            { storage: sessionStorage, paths: ["GLOBAL"] }
        ]
    },
    state:()=>({
        GLOBAL: {} as GLOBAL
    }),
    getters:{
        //返回一个函数
        VAL(state) {
            return function (key:string) {
                return state.GLOBAL[key]
            }
        }
    },
    actions:{
        INIT_GLOBAL:function (){
            let obj: {[key: string]: any} = {};
            this.GLOBAL=obj;
        },
        SET_GLOBAL:function(obj:any){
            this.GLOBAL=obj
        },
        GET_GLOBAL:function ():any {
            return this.GLOBAL;
        },
        SET_GLOBAL_VAL:function(key:string,val:any){
            this.GLOBAL[key]=val
        },
        GET_GLOBAL_VAL:function (key:string):any {
            let VAL=null;
            const _GLOBAL:Record<string,any>=this.GLOBAL;
            if(_GLOBAL[key]){
                VAL=_GLOBAL[key];
            }
            return VAL
        }
    }
  })
