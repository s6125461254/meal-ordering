import { ref } from 'vue'
import type { MealFilter } from '@/types/meal.types'
import { getCurrentWeekLabel } from '@/utils/date.util'

export function useMealFilter(defaults?: Partial<MealFilter>) {
  const filter = ref<MealFilter>({
    location: '大成台南總部',
    weekDate: getCurrentWeekLabel(),
    period: undefined,
    pickupTime: undefined,
    ...defaults,
  })

  function updateFilter(patch: Partial<MealFilter>) {
    filter.value = { ...filter.value, ...patch }
  }

  function resetFilter() {
    filter.value = {
      location: '大成台南總部',
      weekDate: getCurrentWeekLabel(),
      period: undefined,
      pickupTime: undefined,
      ...defaults,
    }
  }

  return {
    filter,
    updateFilter,
    resetFilter,
  }
}
