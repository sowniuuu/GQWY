<template>
  <section class="section">
    <div class="section-title">装备</div>
    <div class="equip-grid">
      <div class="equip-slot">
        <span class="slot-name">武器</span>
        <span class="slot-value">{{ store.data.装备.武器 || '—' }}</span>
      </div>
      <div class="equip-slot">
        <span class="slot-name">载具</span>
        <span class="slot-value">{{ store.data.装备.载具 || '—' }}</span>
      </div>
      <div class="equip-slot">
        <span class="slot-name">其他</span>
        <span class="slot-value">{{ store.data.装备.其他 || '—' }}</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();
</script>

<style lang="scss" scoped>
.equip-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--c-border);
}

.equip-slot {
  background: var(--c-surface);
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.slot-name {
  color: var(--c-text-muted);
  font-size: 0.72rem;
}

.slot-value {
  color: var(--c-text);
  font-size: 0.88rem;
  font-weight: bold;
}
</style>
