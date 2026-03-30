import type { OrderResult } from '@/types/meal.types'

export function calculateTotalAmount(orders: OrderResult[]): number {
  return orders.reduce((sum, order) => sum + order.totalPrice, 0)
}

export function formatPrice(price: number): string {
  return `$${price}`
}
