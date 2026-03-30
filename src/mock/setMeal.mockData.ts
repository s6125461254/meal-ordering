import type { SetMealItem } from '@/types/meal.types'

const defaultCustomization = {
  excludeOptions: [],
  drink: '',
  sweetness: '',
  iceLevel: '',
}

export const setMealList: SetMealItem[] = [
  {
    id: 's1',
    name: '牛肉蔬菜蛋堡套餐',
    price: 70,
    image: '/images/beef-burger-set.jpg',
    quantity: 0,
    customization: { ...defaultCustomization },
  },
  {
    id: 's2',
    name: '什錦雞腿蛋堡套餐',
    price: 70,
    image: '/images/chicken-burger-set.jpg',
    quantity: 0,
    customization: { ...defaultCustomization },
  },
  {
    id: 's3',
    name: '鮪魚蛋餅套餐',
    price: 60,
    image: '/images/tuna-crepe-set.jpg',
    quantity: 0,
    customization: { ...defaultCustomization },
  },
  {
    id: 's4',
    name: '豬排蛋餅套餐',
    price: 60,
    image: '/images/pork-crepe-set.jpg',
    quantity: 0,
    customization: { ...defaultCustomization },
  },
  {
    id: 's5',
    name: '火腿蛋吐司套餐',
    price: 50,
    image: '/images/ham-toast-set.jpg',
    quantity: 0,
    customization: { ...defaultCustomization },
  },
  {
    id: 's6',
    name: '培根蛋吐司套餐',
    price: 50,
    image: '/images/bacon-toast-set.jpg',
    quantity: 0,
    customization: { ...defaultCustomization },
  },
  {
    id: 's7',
    name: '蔬菜蛋吐司套餐',
    price: 45,
    image: '/images/veg-toast-set.jpg',
    quantity: 0,
    customization: { ...defaultCustomization },
  },
  {
    id: 's8',
    name: '鐵板麵套餐',
    price: 55,
    image: '/images/hotplate-noodle-set.jpg',
    quantity: 0,
    customization: { ...defaultCustomization },
  },
]
