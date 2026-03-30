<script setup lang="ts">
import { MEAL_PERIOD_MAP } from '@/constants/meal.constants'
import type { MealPeriod } from '@/types/meal.types'

interface Props {
  period: MealPeriod
}

const props = defineProps<Props>()

const config = MEAL_PERIOD_MAP[props.period]
</script>

<template>
  <span v-if="config" class="meal-period-tag">
    {{ config.label }}
  </span>
</template>

<style scoped>
.meal-period-tag {
  font-size: 13px;
  font-weight: 600;
  color: #1890ff;
  white-space: nowrap;
}
</style>
