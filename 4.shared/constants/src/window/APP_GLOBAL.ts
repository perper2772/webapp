export {};
interface KeyValue<T = any> {
    [key: string]: T;
  }
declare global {
  interface Window {
    APP_GLOBAL: KeyValue;
  }
}

export const APP_GLOBAL=window['APP_GLOBAL'];