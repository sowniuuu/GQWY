<template>
  <section class="section">
    <div class="section-title">威胁</div>
    <div class="content">
      <div class="row">
        <span class="label">侵蚀度</span>
        <div class="bar"><div class="bar-fill" :style="{ width: store.data.威胁.侵蚀度 + '%' }"></div></div>
        <span class="value">{{ store.data.威胁.侵蚀度 }}%</span>
        <span class="tag" :class="threatClass">{{ store.data.威胁.等级 }}</span>
      </div>

      <div v-if="!_.isEmpty(store.data.威胁.已接触实体)" class="entities">
        <div v-for="(e, name) in store.data.威胁.已接触实体" :key="name" class="entity">
          <span class="name">{{ name }}</span>
          <span class="state">{{ e.已遭遇 ? '已遭遇' : '未遭遇' }}</span>
          <span v-if="e.备注" class="note">{{ e.备注 }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import _ from 'lodash';
import { useDataStore } from '../store';

const store = useDataStore();

const threatClass = computed(() => {
  const level = store.data.威胁.等级;
  if (level === '平静') return 'is-calm';
  if (level === '异常') return 'is-anomaly';
  return 'is-critical';
});
</script>

<style lang="scss" scoped>
.entities {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.entity {
  display: flex;
  align-items: center;
  gap: 8px;
}

.entity .name {
  font-weight: bold;
  color: var(--c-text);
}

.entity .state {
  font-size: 0.72rem;
  color: var(--c-text-muted);
}

.entity .note {
  flex: 1;
  color: var(--c-text-muted);
  font-size: 0.76rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tag.is-calm {
  color: var(--c-success);
  border-color: var(--c-success);
}

.tag.is-anomaly {
  color: var(--c-warning);
  border-color: var(--c-warning);
}

.tag.is-critical {
  color: var(--c-danger);
  border-color: var(--c-danger);
}
</style>
