import { simulateApiDelay } from './index'
import { buffetWeeklyMenu } from '@/mock/buffet.mockData'
import { bentoWeeklyMenu } from '@/mock/bento.mockData'
import { setMealList } from '@/mock/setMeal.mockData'
import type { BuffetDayMenu, BentoDayMenu, SetMealItem, OrderSubmitResult } from '@/types/meal.types'

export function fetchBuffetMenu(): Promise<BuffetDayMenu[]> {
  return simulateApiDelay(buffetWeeklyMenu)
}

export function fetchBentoMenu(): Promise<BentoDayMenu[]> {
  return simulateApiDelay(bentoWeeklyMenu)
}

export function fetchSetMealList(): Promise<SetMealItem[]> {
  return simulateApiDelay(setMealList)
}

export function submitMealOrder(result: OrderSubmitResult): Promise<OrderSubmitResult> {
  return simulateApiDelay(result, 500)
}
