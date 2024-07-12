import { UseNamespaceReturn } from '@e-hci/shared--hooks'
import type { CSSProperties, ComputedRef, InjectionKey, Ref } from 'vue'

export type DialogContext = {
  dialogRef: Ref<HTMLElement | undefined>
  headerRef: Ref<HTMLElement | undefined>
  bodyId?: Ref<string>
  // ns: UseNamespaceReturn
  rendered: Ref<boolean>
  style: ComputedRef<CSSProperties>
}

export const dialogInjectionKey: InjectionKey<DialogContext> = Symbol('dialogInjectionKey')
