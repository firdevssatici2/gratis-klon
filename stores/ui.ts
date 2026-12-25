import { defineStore } from 'pinia'
import type { Product } from '~/types'

export interface Toast {
  id: number
  message: string
  tone: 'success' | 'error'
}

const TOAST_DURATION = 4000

export const useUiStore = defineStore('ui', () => {
  const miniCartOpen = ref(false)
  const previewProduct = shallowRef<Product | null>(null)
  const loginOpen = ref(false)
  /** Giriş penceresinden sonra gidilecek adres; boşsa sayfada kalınır. */
  const loginTarget = ref('')
  const toasts = ref<Toast[]>([])
  let nextId = 1

  function dismissToast(id: number): void {
    toasts.value = toasts.value.filter(toast => toast.id !== id)
  }

  function showToast(message: string, tone: Toast['tone'] = 'success'): void {
    const id = nextId++
    toasts.value.push({ id, message, tone })
    setTimeout(() => dismissToast(id), TOAST_DURATION)
  }

  function openLogin(target = ''): void {
    closeOverlays()
    loginTarget.value = target
    loginOpen.value = true
  }

  function closeOverlays(): void {
    loginOpen.value = false
    miniCartOpen.value = false
    previewProduct.value = null
  }

  return { miniCartOpen, previewProduct, loginOpen, loginTarget, toasts, openLogin, showToast, dismissToast, closeOverlays }
})
