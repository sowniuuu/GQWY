<template>
  <section class="section">
    <div class="section-title">物品</div>
    <div v-if="!_.isEmpty(store.data.物品)" class="inv-list">
      <div v-for="(item, name) in store.data.物品" :key="name" class="inv-row">
        <span class="name">{{ name }}</span>
        <span v-if="item.备注" class="note">{{ item.备注 }}</span>
        <span class="count">x{{ item.数量 }}</span>
      </div>
    </div>
    <div v-else class="empty">背包空空如也</div>
  </section>
</template>

<script setup lang="ts">
import _ from 'lodash';
import { useDataStore } from '../store';

const store = useDataStore();
</script>

<style lang="scss" scoped>
.inv-list {
  display: flex;
  flex-direction: column;
}

.inv-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-bottom: 1px solid var(--c-surface);
}

.inv-row:last-child {
  border-bottom: none;
}

.name {
  font-weight: bold;
  color: var(--c-text);
  white-space: nowrap;
}

.note {
  flex: 1;
  color: var(--c-text-muted);
  font-size: 0.76rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.count {
  color: var(--c-accent);
  font-weight: bold;
  font-size: 0.8rem;
}
</style>
