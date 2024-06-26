import { getCurrentInstance, AppContext } from 'vue';


export default function useEventBus(namespace?: string|undefined) {
  const instance = getCurrentInstance();
  if (!instance) {
    console.warn('No Vue instance found. Cannot access EventBus.');
    return undefined;
  }
  const { $EventBus }  = instance.appContext.config.globalProperties;
  return { $EventBus };
}