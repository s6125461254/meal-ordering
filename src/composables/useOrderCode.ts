import { ORDER_CODE_PREFIX } from '@/constants/meal.constants'
import type { MealType } from '@/types/meal.types'

let orderCounter = 140

export function generateOrderCode(type: MealType): string {
  orderCounter++
  const prefix = ORDER_CODE_PREFIX[type] || 'X'
  return `${prefix}${orderCounter}`
}

export function resetOrderCounter() {
  orderCounter = 140
}
