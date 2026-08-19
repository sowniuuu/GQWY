<template>
  <header class="header">
    <div class="time-row">
      <span class="year">{{ store.data.时间.年份 }}</span>
      <span class="date">{{ store.data.时间.月份 }}月{{ store.data.时间.日期 }}日</span>
      <span class="week">{{ store.data.时间.星期 }}</span>
      <span class="period">{{ store.data.时间.时段 }}</span>
    </div>
    <div class="meta-row">
      <span class="loc">{{ store.data.位置.区域 }} · {{ store.data.位置.地点 }}</span>
      <span class="money">${{ store.data.金钱 }}</span>
      <span class="body" :class="bodyClass">{{ store.data.身体状况.状态 }}</span>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();

const bodyClass = computed(() => {
  const s = store.data.身体状况.状态;
  if (s === '健康') return 'is-healthy';
  if (s === '轻伤') return 'is-injured';
  return 'is-critical';
});
</script>

<style lang="scss" scoped>
.header {
  padding: 10px 12px;
  background: linear-gradient(180deg, var(--c-surface-alt), var(--c-surface));
  border-bottom: 1px solid var(--c-primary);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.time-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}

.year {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--c-primary);
  text-shadow: 0 0 8px var(--c-primary);
}

.date {
  font-size: 0.95rem;
  font-weight: bold;
  color: var(--c-text);
}

.week,
.period {
  font-size: 0.78rem;
  color: var(--c-accent);
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.loc {
  flex: 1;
  color: var(--c-text);
  font-size: 0.85rem;
}

.money {
  color: var(--c-warning);
  font-weight: bold;
}

.body {
  padding: 2px 8px;
  border: 1px solid var(--c-border);
  font-weight: bold;
  font-size: 0.8rem;
}

.body.is-healthy {
  color: var(--c-success);
  border-color: var(--c-success);
}

.body.is-injured {
  color: var(--c-warning);
  border-color: var(--c-warning);
}

.body.is-critical {
  color: var(--c-danger);
  border-color: var(--c-danger);
}
</style>
