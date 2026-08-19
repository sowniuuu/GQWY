<template>
  <section class="section">
    <div class="section-title">关系</div>
    <div class="rel-grid">
      <div v-for="(r, name) in store.data.关系" :key="name" class="rel-row">
        <div class="rel-top">
          <span class="name">{{ name }}</span>
          <span v-if="r.知情超自然" class="aware">知情</span>
          <span class="involve" :class="involveClass(r.卷入程度)">{{ r.卷入程度 }}</span>
        </div>
        <div class="trust">
          <div class="bar"><div class="bar-fill" :style="{ width: r.信任 + '%' }"></div></div>
          <span class="value">{{ r.信任 }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();

function involveClass(v: string): string {
  if (v === '主动介入') return 'is-active';
  if (v === '知情') return 'is-aware';
  return 'is-none';
}
</script>

<style lang="scss" scoped>
.rel-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1px;
  background: var(--c-border);
}

.rel-row {
  background: var(--c-surface);
  padding: 7px 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.rel-top {
  display: flex;
  align-items: center;
  gap: 6px;
}

.rel-top .name {
  font-weight: bold;
  color: var(--c-text);
  font-size: 0.82rem;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.aware {
  font-size: 0.68rem;
  color: var(--c-accent);
  border: 1px solid var(--c-accent);
  padding: 0 4px;
}

.involve {
  font-size: 0.7rem;
  color: var(--c-text-muted);
}

.involve.is-aware {
  color: var(--c-accent);
}

.involve.is-active {
  color: var(--c-primary);
}

.trust {
  display: flex;
  align-items: center;
  gap: 6px;
}

.trust .value {
  font-size: 0.74rem;
  min-width: 20px;
  text-align: right;
}

@media (max-width: 480px) {
  .rel-grid {
    grid-template-columns: 1fr;
  }
}
</style>
