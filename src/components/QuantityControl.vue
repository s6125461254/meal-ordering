<script setup lang="ts">
interface Props {
  value: number
  min?: number
  max?: number
}

const props = withDefaults(defineProps<Props>(), {
  min: 0,
  max: 99,
})

const emit = defineEmits<{
  'update:value': [val: number]
}>()

function decrease() {
  if (props.value > props.min) {
    emit('update:value', props.value - 1)
  }
}

function increase() {
  if (props.value < props.max) {
    emit('update:value', props.value + 1)
  }
}
</script>

<template>
  <div class="quantity-control">
    <button
      class="qty-btn"
      :disabled="value <= min"
      @click="decrease"
    >
      &minus;
    </button>
    <span class="qty-value">{{ value }}</span>
    <button
      class="qty-btn"
      :disabled="value >= max"
      @click="increase"
    >
      +
    </button>
  </div>
</template>

<style scoped>
.quantity-control {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.qty-btn {
  width: 24px;
  height: 24px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #333;
  line-height: 1;
  padding: 0;
}

.qty-btn:hover:not(:disabled) {
  border-color: #1890ff;
  color: #1890ff;
}

.qty-btn:disabled {
  color: #d9d9d9;
  cursor: not-allowed;
}

.qty-value {
  min-width: 20px;
  text-align: center;
  font-size: 14px;
}
</style>
