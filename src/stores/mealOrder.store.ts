import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { MealFilter, OrderSubmitResult } from '@/types/meal.types'

export const useMealOrderStore = defineStore('mealOrder', () => {

  const filter = ref<MealFilter>({
    location: '大成台南總部',
    weekDate: '',
  })

  const phone = ref('#5311')

  const orderResult = ref<OrderSubmitResult | null>(null)
  const showSuccessModal = ref(false)

  function setFilter(newFilter: Partial<MealFilter>) {
    filter.value = { ...filter.value, ...newFilter }
  }

  function setOrderResult(result: OrderSubmitResult) {
    orderResult.value = result
    showSuccessModal.value = true
  }

  function closeSuccessModal() {
    showSuccessModal.value = false
    orderResult.value = null
  }

  const hasPhone = computed(() => phone.value.trim().length > 0)

  return {
    filter,
    phone,
    orderResult,
    showSuccessModal,
    hasPhone,
    setFilter,
    setOrderResult,
    closeSuccessModal,
  }
})
