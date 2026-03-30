import type { MealPeriod } from '@/types/meal.types'

export const LOCATION_OPTIONS = [
  { label: '大成台南總部', value: '大成台南總部' },
  { label: '大成台北辦公室', value: '大成台北辦公室' },
]

export const MEAL_PERIOD_MAP: Record<MealPeriod, { label: string; color: string; cardBg: string }> = {
  breakfast: { label: '早餐', color: '#1890ff', cardBg: '#DFF2FE' },
  lunch: { label: '午餐', color: '#1890ff', cardBg: '#FEF3C6' },
  afternoonTea: { label: '下午茶', color: '#1890ff', cardBg: '#D0FAE5' },
  dinner: { label: '晚餐', color: '#1890ff', cardBg: '#DFF2FE' },
}

export const DAY_OF_WEEK_MAP: Record<string, string> = {
  '0': '日',
  '1': '一',
  '2': '二',
  '3': '三',
  '4': '四',
  '5': '五',
  '6': '六',
}

export const ORDER_CODE_PREFIX: Record<string, string> = {
  buffet: 'A',
  bento: 'B',
  setMeal: 'C',
}
