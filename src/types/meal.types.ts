export type MealType = 'buffet' | 'bento' | 'setMeal'

export type MealPeriod = 'breakfast' | 'lunch' | 'afternoonTea' | 'dinner'

export type DayMenuStatus = 'available' | 'suspended' | 'unpublished'

export interface MealFilter {
  location: string
  weekDate: string
  period?: MealPeriod
  pickupTime?: string
}

export interface BuffetPeriodMenu {
  period: MealPeriod
  dishes: string[]
  status: DayMenuStatus
  quantity: number
}

export interface BuffetDayMenu {
  date: string
  dayOfWeek: string
  periods: BuffetPeriodMenu[]
}

export interface BentoItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

export interface BentoPeriodMenu {
  period: MealPeriod
  items: BentoItem[]
  status: DayMenuStatus
}

export interface BentoDayMenu {
  date: string
  dayOfWeek: string
  periods: BentoPeriodMenu[]
}

export interface SetMealCustomization {
  excludeOptions: string[]
  drink: string
  sweetness: string
  iceLevel: string
}

export interface SetMealItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  customization: SetMealCustomization
}

export interface OrderResultItem {
  name: string
  quantity: number
  customization?: string
}

export interface OrderResult {
  orderCode: string
  type: MealType
  typeName: string
  location: string
  date: string
  timeRange: string
  items: OrderResultItem[]
  totalPrice: number
}

export interface OrderSubmitResult {
  orders: OrderResult[]
  phone: string
  paymentMethod: string
  totalAmount: number
}
