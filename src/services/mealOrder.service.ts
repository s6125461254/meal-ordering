import type {
  MealType,
  OrderResult,
  OrderSubmitResult,
  BuffetDayMenu,
  BentoDayMenu,
  SetMealItem,
  SetMealCustomization,
} from '@/types/meal.types'
import { MEAL_PERIOD_MAP } from '@/constants/meal.constants'
import { generateOrderCode } from '@/composables/useOrderCode'
import { calculateTotalAmount } from '@/utils/price.util'

export function buildBuffetOrders(
  menu: BuffetDayMenu[],
  location: string,
): OrderResult[] {
  const orders: OrderResult[] = []

  for (const day of menu) {
    for (const period of day.periods) {
      if (period.quantity > 0 && period.status === 'available') {
        orders.push({
          orderCode: generateOrderCode('buffet'),
          type: 'buffet',
          typeName: '自助餐',
          location,
          date: `2026/${day.date} (${day.dayOfWeek})`,
          timeRange: getDefaultTimeRange(period.period),
          items: [
            {
              name: period.dishes.join('、'),
              quantity: period.quantity,
            },
          ],
          totalPrice: 0,
        })
      }
    }
  }

  return orders
}

export function buildBentoOrders(
  menu: BentoDayMenu[],
  location: string,
): OrderResult[] {
  const orders: OrderResult[] = []

  for (const day of menu) {
    for (const period of day.periods) {
      const selectedItems = period.items.filter((item) => item.quantity > 0)
      if (selectedItems.length > 0) {
        const totalPrice = selectedItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0,
        )
        orders.push({
          orderCode: generateOrderCode('bento'),
          type: 'bento',
          typeName: '便當',
          location,
          date: `2026/${day.date} (${day.dayOfWeek})`,
          timeRange: getDefaultTimeRange(period.period),
          items: selectedItems.map((item) => ({
            name: item.name,
            quantity: item.quantity,
          })),
          totalPrice,
        })
      }
    }
  }

  return orders
}

export function buildSetMealOrders(
  meals: SetMealItem[],
  location: string,
  date: string,
  pickupTime: string,
): OrderResult[] {
  const selectedMeals = meals.filter((m) => m.quantity > 0)
  if (selectedMeals.length === 0) return []

  const totalPrice = selectedMeals.reduce(
    (sum, m) => sum + m.price * m.quantity,
    0,
  )

  return [
    {
      orderCode: generateOrderCode('setMeal'),
      type: 'setMeal',
      typeName: '套餐',
      location,
      date,
      timeRange: pickupTime,
      items: selectedMeals.map((m) => ({
        name: m.name,
        quantity: m.quantity,
        customization: formatCustomization(m.customization),
      })),
      totalPrice,
    },
  ]
}

export function formatCustomization(c: SetMealCustomization): string {
  const parts: string[] = []
  if (c.excludeOptions.length > 0) parts.push(c.excludeOptions.join('、'))
  if (c.drink) parts.push(c.drink)
  if (c.sweetness) parts.push(c.sweetness)
  if (c.iceLevel) parts.push(c.iceLevel)
  return parts.join('、')
}

export function buildSubmitResult(
  orders: OrderResult[],
  phone: string,
): OrderSubmitResult {
  return {
    orders,
    phone,
    paymentMethod: '薪水給付',
    totalAmount: calculateTotalAmount(orders),
  }
}

function getDefaultTimeRange(period: string): string {
  const timeRanges: Record<string, string> = {
    breakfast: '07:00-09:00',
    lunch: '11:00-13:30',
    afternoonTea: '14:00-17:00',
    dinner: '17:30-20:00',
  }
  return timeRanges[period] || ''
}

export function getPeriodLabel(period: string): string {
  return MEAL_PERIOD_MAP[period as keyof typeof MEAL_PERIOD_MAP]?.label || period
}
