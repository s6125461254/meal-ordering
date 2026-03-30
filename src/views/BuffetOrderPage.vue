<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Button, Input, message } from 'ant-design-vue'
import MealFilterBar from '@/components/MealFilterBar.vue'
import MealPeriodTag from '@/components/MealPeriodTag.vue'
import QuantityControl from '@/components/QuantityControl.vue'
import OrderSuccessModal from '@/components/OrderSuccessModal.vue'
import { buffetConfig } from '@/configs/buffet.config'
import { useMealFilter } from '@/composables/useMealFilter'
import { useMealOrder } from '@/composables/useMealOrder'
import { buildBuffetOrders, buildSubmitResult } from '@/services/mealOrder.service'
import { formatPrice } from '@/utils/price.util'
import { fetchBuffetMenu } from '@/api/mealOrder.api'
import { MEAL_PERIOD_MAP } from '@/constants/meal.constants'
import type { BuffetDayMenu, MealPeriod } from '@/types/meal.types'

const { filter } = useMealFilter()
const { loading, showSuccessModal, submitResult, phone, submitOrder, closeModal } = useMealOrder()

const weeklyMenu = ref<BuffetDayMenu[]>([])

onMounted(async () => {
  weeklyMenu.value = await fetchBuffetMenu()
})

const totalAmount = computed(() => {
  let total = 0
  for (const day of weeklyMenu.value) {
    for (const period of day.periods) {
      if (period.quantity > 0) {
        total += period.quantity * 30
      }
    }
  }
  return total
})

function getStatusText(status: string): string {
  switch (status) {
    case 'suspended': return '總部股東會，暫停供餐。'
    case 'unpublished': return '尚未公布菜色。'
    default: return ''
  }
}

function handleSubmit() {
  const orders = buildBuffetOrders(weeklyMenu.value, filter.value.location)
  if (orders.length === 0) {
    message.warning('請先選擇餐點數量')
    return
  }
  submitOrder(orders, phone.value)
}

function getCardBg(period: MealPeriod): string {
  return MEAL_PERIOD_MAP[period]?.cardBg || '#fff'
}

function handleSearch() {
  message.info('搜尋功能（模擬）')
}
</script>

<template>
  <div class="buffet-order-page">
    <MealFilterBar
      :location="filter.location"
      :week-date="filter.weekDate"
      :deadline-text="buffetConfig.deadlineText"
      @update:location="filter.location = $event"
      @update:week-date="filter.weekDate = $event"
      @search="handleSearch"
    />

    <div class="order-header">
      <div class="total-amount">
        預付金額 <strong>{{ formatPrice(totalAmount) }}</strong>
      </div>
      <div class="submit-area">
        <span class="phone-label">＊分機或聯絡電話</span>
        <Input v-model:value="phone" style="width: 120px" />
        <Button type="primary" :loading="loading" @click="handleSubmit">
          送出報餐
        </Button>
      </div>
    </div>

    <div class="weekly-menu">
      <div v-for="day in weeklyMenu" :key="day.date" class="day-section">
        <div class="day-header">
          <span class="day-date">{{ day.date }} ({{ day.dayOfWeek }})</span>
        </div>

        <div v-if="day.periods.some(p => p.status === 'available')" class="periods-row">
          <div
            v-for="period in day.periods.filter(p => p.status === 'available')"
            :key="period.period"
            class="period-card"
            :style="{ backgroundColor: getCardBg(period.period) }"
          >
            <div class="card-left">
              <div class="card-top">
                <MealPeriodTag :period="period.period" />
                <span v-if="period.quantity > 0" class="period-price">{{ formatPrice(period.quantity * 30) }}</span>
              </div>
              <div class="card-dishes">
                {{ period.dishes.join('、') }}
                <span v-if="period.quantity > 0" class="qty-badge">x{{ period.quantity }}</span>
              </div>
            </div>
            <QuantityControl
              :value="period.quantity"
              @update:value="period.quantity = $event"
            />
          </div>
        </div>

        <div v-else class="day-unavailable">
          {{ getStatusText(day.periods[0]?.status || 'unpublished') }}
        </div>
      </div>
    </div>

    <OrderSuccessModal
      :open="showSuccessModal"
      :result="submitResult"
      @close="closeModal"
    />
  </div>
</template>

<style scoped>
.buffet-order-page {
  padding: 0;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding: 0 4px;
}

.total-amount {
  font-size: 16px;
  color: #333;
}

.total-amount strong {
  font-size: 22px;
  color: #1890ff;
  font-weight: 700;
}

.submit-area {
  display: flex;
  align-items: center;
  gap: 8px;
}

.phone-label {
  color: #ff4d4f;
  font-size: 13px;
  white-space: nowrap;
}

.weekly-menu {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.day-section {
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 16px;
}

.day-header {
  margin-bottom: 8px;
}

.day-date {
  font-size: 15px;
  font-weight: 600;
  color: #1890ff;
}

.periods-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.period-card {
  display: flex;
  align-items: center;
  gap: 12px;
  border-radius: 8px;
  padding: 10px 16px;
}

.card-left {
  flex: 1;
  min-width: 0;
}

.card-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.period-price {
  margin-left: auto;
  font-size: 14px;
  color: #333;
}

.card-dishes {
  font-size: 13px;
  color: #333;
  line-height: 1.5;
}

.qty-badge {
  color: #ff4d4f;
  font-weight: 600;
  font-size: 13px;
}

.day-unavailable {
  color: #999;
  font-size: 13px;
  padding: 4px 0;
}
</style>
