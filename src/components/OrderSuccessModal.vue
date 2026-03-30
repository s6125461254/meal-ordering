<script setup lang="ts">
import { Modal } from 'ant-design-vue'
import { CheckCircleFilled, CloseOutlined } from '@ant-design/icons-vue'
import OrderSummaryCard from './OrderSummaryCard.vue'
import type { OrderSubmitResult } from '@/types/meal.types'
import { formatPrice } from '@/utils/price.util'

interface Props {
  open: boolean
  result: OrderSubmitResult | null
}

defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <Modal
    :open="open"
    :footer="null"
    :closable="false"
    width="520px"
    @cancel="emit('close')"
  >
    <div v-if="result" class="success-modal">
      <div class="modal-header">
        <CloseOutlined class="close-icon" @click="emit('close')" />
        <CheckCircleFilled class="success-icon" />
        <span class="success-title">報餐成功！</span>
      </div>

      <div class="orders-list">
        <OrderSummaryCard
          v-for="order in result.orders"
          :key="order.orderCode"
          :order="order"
        />
      </div>

      <div class="modal-footer">
        <div class="footer-row">
          <span class="footer-label">分機或聯絡電話</span>
          <span class="footer-value">{{ result.phone }}</span>
        </div>
        <div class="footer-row">
          <span class="footer-payment">＊{{ result.paymentMethod }}</span>
          <span class="footer-total">
            預付金額 <strong>{{ formatPrice(result.totalAmount) }}</strong>
          </span>
        </div>
      </div>
    </div>
  </Modal>
</template>

<style scoped>
.success-modal {
  padding: 8px 0;
}

.modal-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  position: relative;
}

.close-icon {
  position: absolute;
  left: 0;
  cursor: pointer;
  font-size: 16px;
  color: #999;
}

.success-icon {
  color: #52c41a;
  font-size: 22px;
  margin-left: 28px;
}

.success-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.orders-list {
  background: #fafafa;
  border-radius: 8px;
  margin-bottom: 16px;
}

.modal-footer {
  padding-top: 8px;
}

.footer-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.footer-label {
  color: #666;
  font-size: 14px;
}

.footer-value {
  color: #333;
  font-size: 14px;
}

.footer-payment {
  color: #1890ff;
  font-size: 14px;
  font-weight: 500;
}

.footer-total {
  font-size: 14px;
  color: #333;
}

.footer-total strong {
  font-size: 20px;
  color: #1890ff;
  font-weight: 700;
}
</style>
