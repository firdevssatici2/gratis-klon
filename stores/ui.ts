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

  function closeOverlays(): void {
    miniCartOpen.value = false
    previewProduct.value = null
  }

  return { miniCartOpen, previewProduct, toasts, showToast, dismissToast, closeOverlays }
})
