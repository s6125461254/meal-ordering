<script setup lang="ts">
import { Select, DatePicker, Button, Input, TimePicker } from 'ant-design-vue'
import { SearchOutlined } from '@ant-design/icons-vue'
import { LOCATION_OPTIONS } from '@/constants/meal.constants'

interface Props {
  location: string
  weekDate: string
  deadlineText?: string
  showPeriod?: boolean
  periodOptions?: { label: string; value: string }[]
  periodValue?: string
  showPickupTime?: boolean
  pickupTimeValue?: string
  pickupTimeOptions?: { label: string; value: string }[]
}

const props = withDefaults(defineProps<Props>(), {
  deadlineText: '',
  showPeriod: false,
  showPickupTime: false,
})

const emit = defineEmits<{
  'update:location': [value: string]
  'update:weekDate': [value: string]
  'update:periodValue': [value: string]
  'update:pickupTimeValue': [value: string]
  search: []
}>()
</script>

<template>
  <div class="meal-filter-bar">
    <div class="filter-row">
      <div class="filter-item">
        <span class="filter-label">用餐地點</span>
        <Select
          :value="props.location"
          :options="LOCATION_OPTIONS"
          style="width: 180px"
          @update:value="emit('update:location', $event)"
        />
      </div>

      <div class="filter-item">
        <span class="filter-label">用餐日期</span>
        <Input
          :value="props.weekDate"
          style="width: 180px"
          readonly
        />
      </div>

      <div v-if="showPeriod && periodOptions" class="filter-item">
        <span class="filter-label">時段</span>
        <Select
          :value="props.periodValue"
          :options="periodOptions"
          style="width: 120px"
          @update:value="emit('update:periodValue', $event)"
        />
      </div>

      <div v-if="showPickupTime && pickupTimeOptions" class="filter-item">
        <span class="filter-label">取餐時間</span>
        <Select
          :value="props.pickupTimeValue"
          :options="pickupTimeOptions"
          style="width: 120px"
          @update:value="emit('update:pickupTimeValue', $event)"
        />
      </div>

      <Button type="default" @click="emit('search')">
        <template #icon><SearchOutlined /></template>
        搜尋
      </Button>
    </div>

    <div v-if="deadlineText" class="deadline-text">
      {{ deadlineText }}
    </div>
  </div>
</template>

<style scoped>
.meal-filter-bar {
  background: #fff;
  padding: 16px 24px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  margin-bottom: 16px;
}

.filter-row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-label {
  color: #666;
  font-size: 14px;
  white-space: nowrap;
}

.deadline-text {
  margin-top: 8px;
  font-size: 12px;
  color: #999;
}
</style>
