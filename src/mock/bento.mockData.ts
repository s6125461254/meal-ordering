import type { BentoDayMenu } from '@/types/meal.types'

export const bentoWeeklyMenu: BentoDayMenu[] = [
  {
    date: '02/02',
    dayOfWeek: '一',
    periods: [
      {
        period: 'lunch',
        items: [],
        status: 'suspended',
      },
      {
        period: 'dinner',
        items: [],
        status: 'suspended',
      },
    ],
  },
  {
    date: '02/03',
    dayOfWeek: '二',
    periods: [
      {
        period: 'lunch',
        items: [
          { id: 'b1', name: '雞肉便當', price: 30, image: '/images/chicken-bento.jpg', quantity: 0 },
          { id: 'b2', name: '炸魚便當', price: 30, image: '/images/fish-bento.jpg', quantity: 0 },
          { id: 'b3', name: '豬肉便當', price: 30, image: '/images/pork-bento.jpg', quantity: 0 },
          { id: 'b4', name: '素食便當', price: 30, image: '/images/veg-bento.jpg', quantity: 0 },
        ],
        status: 'available',
      },
      {
        period: 'dinner',
        items: [
          { id: 'b5', name: '雞肉便當', price: 30, image: '/images/chicken-bento.jpg', quantity: 0 },
          { id: 'b6', name: '炸魚便當', price: 30, image: '/images/fish-bento.jpg', quantity: 0 },
          { id: 'b7', name: '豬肉便當', price: 30, image: '/images/pork-bento.jpg', quantity: 0 },
          { id: 'b8', name: '素食便當', price: 30, image: '/images/veg-bento.jpg', quantity: 0 },
        ],
        status: 'available',
      },
    ],
  },
  {
    date: '02/04',
    dayOfWeek: '三',
    periods: [
      {
        period: 'lunch',
        items: [
          { id: 'b9', name: '雞肉便當', price: 30, image: '/images/chicken-bento.jpg', quantity: 0 },
          { id: 'b10', name: '炸魚便當', price: 30, image: '/images/fish-bento.jpg', quantity: 0 },
          { id: 'b11', name: '豬肉便當', price: 30, image: '/images/pork-bento.jpg', quantity: 0 },
          { id: 'b12', name: '素食便當', price: 30, image: '/images/veg-bento.jpg', quantity: 0 },
        ],
        status: 'available',
      },
      {
        period: 'dinner',
        items: [
          { id: 'b13', name: '雞肉便當', price: 30, image: '/images/chicken-bento.jpg', quantity: 0 },
          { id: 'b14', name: '炸魚便當', price: 30, image: '/images/fish-bento.jpg', quantity: 0 },
          { id: 'b15', name: '豬肉便當', price: 30, image: '/images/pork-bento.jpg', quantity: 0 },
          { id: 'b16', name: '素食便當', price: 30, image: '/images/veg-bento.jpg', quantity: 0 },
        ],
        status: 'available',
      },
    ],
  },
  {
    date: '02/05',
    dayOfWeek: '四',
    periods: [
      { period: 'lunch', items: [], status: 'unpublished' },
      { period: 'dinner', items: [], status: 'unpublished' },
    ],
  },
  {
    date: '02/06',
    dayOfWeek: '五',
    periods: [
      { period: 'lunch', items: [], status: 'unpublished' },
      { period: 'dinner', items: [], status: 'unpublished' },
    ],
  },
]
