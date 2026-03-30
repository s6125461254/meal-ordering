<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const tabs = [
  { key: '/buffet', label: '自助餐報餐' },
  { key: '/bento', label: '便當報餐' },
  { key: '/set-meal', label: '套餐報餐' },
]

const activeTab = ref(route.path)

watch(() => route.path, (path) => {
  activeTab.value = path
})

function onTabChange(key: string) {
  activeTab.value = key
  router.push(key)
}
</script>

<template>
  <div class="app-layout">
    <header class="app-header">
      <nav class="tab-nav">
        <span class="nav-item disabled">報餐紀錄</span>
        <span
          v-for="tab in tabs"
          :key="tab.key"
          class="nav-item"
          :class="{ active: activeTab === tab.key }"
          @click="onTabChange(tab.key)"
        >
          {{ tab.label }}
        </span>
        <span class="nav-item disabled">每週菜單</span>
      </nav>
    </header>
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  background: #f5f5f5;
}

.app-header {
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
}

.tab-nav {
  display: flex;
  gap: 0;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 24px;
}

.nav-item {
  padding: 14px 20px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  border-bottom: 3px solid transparent;
  transition: all 0.2s;
  user-select: none;
}

.nav-item:hover:not(.disabled) {
  color: #1890ff;
}

.nav-item.active {
  color: #1890ff;
  border-bottom-color: #1890ff;
  font-weight: 500;
}

.nav-item.disabled {
  color: #bbb;
  cursor: default;
}

.app-main {
  max-width: 1440px;
  margin: 0 auto;
  padding: 20px 24px;
}
</style>
