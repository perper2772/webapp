import {
    computed
  } from "vue";

import {useAppStore} from '@e-hci/shared--stores';

export default function useTheme(namespace?: string|undefined) {
    const AppStore = useAppStore();
    const theme = computed(() => {
        return AppStore.GET_THEME()
    })
    return { theme };
}