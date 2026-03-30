import { DAY_OF_WEEK_MAP } from '@/constants/meal.constants'

export function formatDateWithDay(date: string, dayOfWeek: string): string {
  return `${date} (${dayOfWeek})`
}

export function getCurrentWeekLabel(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1
  const day = now.getDate()
  const weekOfMonth = Math.ceil(day / 7)
  return `${year}/${month}月/第${weekOfMonth}週`
}

export function getDayOfWeekLabel(date: Date): string {
  return DAY_OF_WEEK_MAP[date.getDay().toString()] || ''
}

export function formatTimeRange(start: string, end: string): string {
  return `${start}-${end}`
}
