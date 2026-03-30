<script setup lang="ts">
import { ref, computed, onMounted, reactive } from 'vue'
import { Button, Input, Modal, Checkbox, Radio, RadioGroup, CheckboxGroup, message } from 'ant-design-vue'
import MealFilterBar from '@/components/MealFilterBar.vue'
import QuantityControl from '@/components/QuantityControl.vue'
import OrderSuccessModal from '@/components/OrderSuccessModal.vue'
import { setMealConfig } from '@/configs/setMeal.config'
import { useMealFilter } from '@/composables/useMealFilter'
import { useMealOrder } from '@/composables/useMealOrder'
import { buildSetMealOrders } from '@/services/mealOrder.service'
import { formatPrice } from '@/utils/price.util'
import { formatCustomization } from '@/services/mealOrder.service'
import { fetchSetMealList } from '@/api/mealOrder.api'
import type { SetMealItem, SetMealCustomization } from '@/types/meal.types'

const { filter } = useMealFilter({
  period: 'breakfast',
  pickupTime: '08:15',
})
const { loading, showSuccessModal, submitResult, phone, submitOrder, closeModal } = useMealOrder()

const mealList = ref<SetMealItem[]>([])

onMounted(async () => {
  mealList.value = await fetchSetMealList()
})

const customizeModalOpen = ref(false)
const currentEditIndex = ref(-1)
const editingCustomization = reactive<SetMealCustomization>({
  excludeOptions: [],
  drink: '',
  sweetness: '',
  iceLevel: '',
})

const totalAmount = computed(() => {
  return mealList.value.reduce((sum, m) => sum + m.price * m.quantity, 0)
})

function openCustomize(index: number) {
  currentEditIndex.value = index
  const meal = mealList.value[index]
  editingCustomization.excludeOptions = [...meal.customization.excludeOptions]
  editingCustomization.drink = meal.customization.drink
  editingCustomization.sweetness = meal.customization.sweetness
  editingCustomization.iceLevel = meal.customization.iceLevel
  customizeModalOpen.value = true
}

function saveCustomization() {
  if (currentEditIndex.value >= 0) {
    const meal = mealList.value[currentEditIndex.value]
    meal.customization = { ...editingCustomization }
  }
  customizeModalOpen.value = false
}

function cancelCustomization() {
  customizeModalOpen.value = false
}

function getCustomizationDisplay(meal: SetMealItem): string {
  return formatCustomization(meal.customization)
}

function handleSubmit() {
  const orders = buildSetMealOrders(
    mealList.value,
    filter.value.location,
    `2026/02/02 (一)`,
    filter.value.pickupTime || '08:15',
  )
  if (orders.length === 0) {
    message.warning('請先選擇套餐品項')
    return
  }
  submitOrder(orders, phone.value)
}

function handleSearch() {
  message.info('搜尋功能（模擬）')
}
</script>

<template>
  <div class="set-meal-order-page">
    <MealFilterBar
      :location="filter.location"
      :week-date="filter.weekDate"
      :deadline-text="setMealConfig.deadlineText"
      :show-period="true"
      :period-options="setMealConfig.periodOptions"
      :period-value="filter.period"
      :show-pickup-time="true"
      :pickup-time-options="setMealConfig.pickupTimeOptions"
      :pickup-time-value="filter.pickupTime"
      @update:location="filter.location = $event"
      @update:week-date="filter.weekDate = $event"
      @update:period-value="filter.period = $event"
      @update:pickup-time-value="filter.pickupTime = $event"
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

    <div class="meal-grid">
      <div
        v-for="(meal, index) in mealList"
        :key="meal.id"
        class="meal-card"
        @click="openCustomize(index)"
      >
        <div class="meal-image">
          <img :src="meal.image" :alt="meal.name" />
        </div>
        <div class="meal-content">
          <div class="meal-name">{{ meal.name }}</div>
          <div class="meal-price">{{ formatPrice(meal.price) }}</div>
          <div v-if="getCustomizationDisplay(meal)" class="meal-customize-info">
            {{ getCustomizationDisplay(meal) }}
          </div>
        </div>
        <div class="meal-actions" @click.stop>
          <QuantityControl
            :value="meal.quantity"
            @update:value="meal.quantity = $event"
          />
        </div>
      </div>
    </div>

    <Modal
      :open="customizeModalOpen"
      :footer="null"
      :closable="false"
      width="700px"
      @cancel="cancelCustomization"
    >
      <div v-if="currentEditIndex >= 0" class="customize-modal">
        <div class="customize-header">
          <span class="customize-title">
            {{ mealList[currentEditIndex]?.name }}/{{ formatPrice(mealList[currentEditIndex]?.price || 0) }}
          </span>
          <div class="customize-buttons">
            <Button type="primary" @click="saveCustomization">儲存</Button>
            <Button danger @click="cancelCustomization">取消</Button>
          </div>
        </div>

        <div class="customize-section">
          <h4>客製選項</h4>
          <CheckboxGroup v-model:value="editingCustomization.excludeOptions">
            <Checkbox
              v-for="opt in setMealConfig.excludeOptions"
              :key="opt.value"
              :value="opt.value"
            >
              {{ opt.label }}
            </Checkbox>
          </CheckboxGroup>
        </div>

        <div class="customize-section">
          <h4>中杯飲料＊1</h4>
          <RadioGroup v-model:value="editingCustomization.drink">
            <Radio
              v-for="opt in setMealConfig.drinkOptions"
              :key="opt.value"
              :value="opt.value"
            >
              {{ opt.label }}
            </Radio>
          </RadioGroup>
        </div>

        <div class="customize-section">
          <h4>甜度</h4>
          <RadioGroup v-model:value="editingCustomization.sweetness">
            <Radio
              v-for="opt in setMealConfig.sweetnessOptions"
              :key="opt.value"
              :value="opt.value"
            >
              {{ opt.label }}
            </Radio>
          </RadioGroup>
        </div>

        <div class="customize-section">
          <h4>冰量</h4>
          <RadioGroup v-model:value="editingCustomization.iceLevel">
            <Radio
              v-for="opt in setMealConfig.iceLevelOptions"
              :key="opt.value"
              :value="opt.value"
            >
              {{ opt.label }}
            </Radio>
          </RadioGroup>
        </div>
      </div>
    </Modal>

    <OrderSuccessModal
      :open="showSuccessModal"
      :result="submitResult"
      @close="closeModal"
    />
  </div>
</template>

<style scoped>
.set-meal-order-page {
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

.meal-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.meal-card {
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow 0.2s;
  background: #fff;
}

.meal-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.meal-image {
  width: 100%;
  height: 140px;
  background: #f5f5f5;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.meal-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.meal-content {
  padding: 12px;
}

.meal-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.meal-price {
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
}

.meal-customize-info {
  font-size: 12px;
  color: #999;
}

.meal-actions {
  padding: 8px 12px 12px;
  display: flex;
  justify-content: flex-end;
}

.customize-modal {
  padding: 8px 0;
}

.customize-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.customize-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.customize-buttons {
  display: flex;
  gap: 8px;
}

.customize-section {
  margin-bottom: 20px;
}

.customize-section h4 {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.customize-section :deep(.ant-checkbox-group),
.customize-section :deep(.ant-radio-group) {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}
</style>
