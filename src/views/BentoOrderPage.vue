<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Button, Input, Collapse, CollapsePanel, message } from 'ant-design-vue'
import MealFilterBar from '@/components/MealFilterBar.vue'
import MealPeriodTag from '@/components/MealPeriodTag.vue'
import QuantityControl from '@/components/QuantityControl.vue'
import OrderSuccessModal from '@/components/OrderSuccessModal.vue'
import { bentoConfig } from '@/configs/bento.config'
import { useMealFilter } from '@/composables/useMealFilter'
import { useMealOrder } from '@/composables/useMealOrder'
import { buildBentoOrders } from '@/services/mealOrder.service'
import { formatPrice } from '@/utils/price.util'
import { fetchBentoMenu } from '@/api/mealOrder.api'
import { MEAL_PERIOD_MAP } from '@/constants/meal.constants'
import type { BentoDayMenu, BentoPeriodMenu, MealPeriod } from '@/types/meal.types'

const { filter } = useMealFilter()
const { loading, showSuccessModal, submitResult, phone, submitOrder, closeModal } = useMealOrder()

const weeklyMenu = ref<BentoDayMenu[]>([])

onMounted(async () => {
  weeklyMenu.value = await fetchBentoMenu()
})

const totalAmount = computed(() => {
  let total = 0
  for (const day of weeklyMenu.value) {
    for (const period of day.periods) {
      for (const item of period.items) {
        total += item.price * item.quantity
      }
    }
  }
  return total
})

function getPeriodSummary(period: BentoPeriodMenu): string {
  const selected = period.items.filter((i) => i.quantity > 0)
  if (selected.length === 0) return ''
  return selected.map((i) => `${i.name}x${i.quantity}`).join('、')
}

function getPeriodTotal(period: BentoPeriodMenu): number {
  return period.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
}

function handleSubmit() {
  const orders = buildBentoOrders(weeklyMenu.value, filter.value.location)
  if (orders.length === 0) {
    message.warning('請先選擇便當品項')
    return
  }
  submitOrder(orders, phone.value)
}

function handleSearch() {
  message.info('搜尋功能（模擬）')
}
</script>

<template>
  <div class="bento-order-page">
    <MealFilterBar
      :location="filter.location"
      :week-date="filter.weekDate"
      :deadline-text="bentoConfig.deadlineText"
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

        <template v-if="day.periods.some(p => p.status === 'available')">
          <div class="periods-row">
            <div
              v-for="period in day.periods"
              :key="period.period"
              class="period-collapse-card"
            >
              <template v-if="period.status === 'available'">
                <Collapse :bordered="false" class="period-collapse">
                  <CollapsePanel>
                    <template #header>
                      <div class="collapse-header">
                        <MealPeriodTag :period="period.period" />
                        <span v-if="getPeriodSummary(period)" class="period-summary">
                          {{ getPeriodSummary(period) }}
                        </span>
                        <span v-if="getPeriodTotal(period) > 0" class="period-total">
                          {{ formatPrice(getPeriodTotal(period)) }}
                        </span>
                      </div>
                    </template>
                    <div class="bento-items">
                      <div
                        v-for="item in period.items"
                        :key="item.id"
                        class="bento-item"
                      >
                        <div class="bento-image">
                          <img :src="item.image" :alt="item.name" />
                        </div>
                        <div class="bento-info">
                          <div class="bento-name">{{ item.name }}</div>
                          <div class="bento-price">{{ formatPrice(item.price) }}</div>
                        </div>
                        <QuantityControl
                          :value="item.quantity"
                          @update:value="item.quantity = $event"
                        />
                      </div>
                    </div>
                  </CollapsePanel>
                </Collapse>
              </template>
              <template v-else>
                <div class="period-unavailable">
                  <MealPeriodTag :period="period.period" />
                  <span class="unavailable-text">尚未公布菜色。</span>
                </div>
              </template>
            </div>
          </div>
        </template>

        <template v-else>
          <div class="day-unavailable">
            尚未公布菜色。
          </div>
        </template>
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
.bento-order-page {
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
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.period-collapse-card {
  flex: 1;
  min-width: 240px;
}

.period-collapse {
  background: #fff;
}

.collapse-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.period-summary {
  color: #333;
  font-size: 13px;
}

.period-summary strong {
  color: #ff4d4f;
}

.period-total {
  margin-left: auto;
  font-size: 14px;
  color: #333;
}

.bento-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bento-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bento-image {
  width: 56px;
  height: 56px;
  border-radius: 8px;
  overflow: hidden;
  background: #f5f5f5;
  flex-shrink: 0;
}

.bento-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bento-info {
  flex: 1;
}

.bento-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.bento-price {
  font-size: 13px;
  color: #666;
}

.period-unavailable {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
}

.unavailable-text {
  color: #999;
  font-size: 13px;
}

.day-unavailable {
  color: #999;
  font-size: 13px;
  padding: 4px 0;
}
</style>
