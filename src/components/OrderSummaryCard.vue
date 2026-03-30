<script setup lang="ts">
import type { OrderResult } from '@/types/meal.types'
import { formatPrice } from '@/utils/price.util'

interface Props {
  order: OrderResult
}

defineProps<Props>()
</script>

<template>
  <div class="order-summary-card">
    <div class="card-header">
      <span class="order-code">取餐號碼 {{ order.orderCode }}</span>
    </div>
    <div class="card-meta">
      {{ order.typeName }} | {{ order.location }}
    </div>
    <div v-if="order.timeRange" class="card-date">
      {{ order.date }} {{ order.timeRange }}
    </div>
    <div class="card-items">
      <div v-for="(item, idx) in order.items" :key="idx" class="item-row">
        <span class="item-name">
          <strong>{{ item.name }}</strong>
          <span v-if="item.quantity > 1" class="item-qty">x{{ item.quantity }}</span>
        </span>
      </div>
      <div v-for="(item, idx) in order.items" :key="'c' + idx">
        <div v-if="item.customization" class="item-customization">
          {{ item.customization }}
        </div>
      </div>
    </div>
    <div v-if="order.totalPrice > 0" class="card-price">
      {{ formatPrice(order.totalPrice) }}
    </div>
  </div>
</template>

<style scoped>
.order-summary-card {
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.order-summary-card:last-child {
  border-bottom: none;
}

.card-header {
  margin-bottom: 4px;
}

.order-code {
  color: #1890ff;
  font-weight: 600;
  font-size: 15px;
}

.card-meta {
  color: #999;
  font-size: 12px;
  margin-bottom: 4px;
}

.card-date {
  color: #999;
  font-size: 12px;
  margin-bottom: 8px;
}

.card-items {
  margin-bottom: 4px;
}

.item-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.item-name strong {
  color: #333;
  font-size: 14px;
}

.item-qty {
  color: #ff4d4f;
  font-size: 14px;
  font-weight: 600;
}

.item-customization {
  color: #999;
  font-size: 12px;
}

.card-price {
  text-align: right;
  font-size: 14px;
  color: #333;
}
</style>
