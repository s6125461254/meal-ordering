import { ref, computed } from 'vue'
import type { OrderResult, OrderSubmitResult } from '@/types/meal.types'
import { calculateTotalAmount } from '@/utils/price.util'

export function useMealOrder() {
  const loading = ref(false)
  const showSuccessModal = ref(false)
  const submitResult = ref<OrderSubmitResult | null>(null)
  const phone = ref('#5311')

  const totalAmount = computed(() => {
    if (!submitResult.value) return 0
    return submitResult.value.totalAmount
  })

  async function submitOrder(
    orders: OrderResult[],
    phoneNumber: string,
  ) {
    if (orders.length === 0) return

    loading.value = true

    try {

      await new Promise((resolve) => setTimeout(resolve, 500))

      submitResult.value = {
        orders,
        phone: phoneNumber,
        paymentMethod: '薪水給付',
        totalAmount: calculateTotalAmount(orders),
      }
      showSuccessModal.value = true
    } finally {
      loading.value = false
    }
  }

  function closeModal() {
    showSuccessModal.value = false
    submitResult.value = null
  }

  return {
    loading,
    showSuccessModal,
    submitResult,
    phone,
    totalAmount,
    submitOrder,
    closeModal,
  }
}
