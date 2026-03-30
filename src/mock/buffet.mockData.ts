import type { BuffetDayMenu } from '@/types/meal.types'

export const buffetWeeklyMenu: BuffetDayMenu[] = [
  {
    date: '02/02',
    dayOfWeek: '一',
    periods: [
      { period: 'lunch', dishes: [], status: 'suspended', quantity: 0 },
      { period: 'dinner', dishes: [], status: 'suspended', quantity: 0 },
    ],
  },
  {
    date: '02/03',
    dayOfWeek: '二',
    periods: [
      {
        period: 'lunch',
        dishes: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        status: 'available',
        quantity: 0,
      },
      {
        period: 'afternoonTea',
        dishes: ['薯條', '杯子蛋糕'],
        status: 'available',
        quantity: 0,
      },
    ],
  },
  {
    date: '02/04',
    dayOfWeek: '三',
    periods: [
      {
        period: 'lunch',
        dishes: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        status: 'available',
        quantity: 0,
      },
      {
        period: 'afternoonTea',
        dishes: ['薯條', '杯子蛋糕'],
        status: 'available',
        quantity: 0,
      },
      {
        period: 'dinner',
        dishes: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        status: 'available',
        quantity: 0,
      },
    ],
  },
  {
    date: '02/05',
    dayOfWeek: '四',
    periods: [
      { period: 'lunch', dishes: [], status: 'suspended', quantity: 0 },
      { period: 'dinner', dishes: [], status: 'suspended', quantity: 0 },
    ],
  },
  {
    date: '02/06',
    dayOfWeek: '五',
    periods: [
      {
        period: 'lunch',
        dishes: ['炒麵', '蔥爆牛肉', '炒空心菜'],
        status: 'available',
        quantity: 0,
      },
    ],
  },
]
