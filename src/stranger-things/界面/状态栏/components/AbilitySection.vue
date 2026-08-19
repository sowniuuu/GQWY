<template>
  <section class="section">
    <div class="section-title">超能力</div>
    <div class="content">
      <div v-if="store.data.超能力.拥有" class="ability">
        <div class="row">
          <span class="label">类型</span>
          <span class="value">{{ store.data.超能力.类型 || '未明确' }}</span>
        </div>
        <div class="row">
          <span class="label">能量</span>
          <div class="bar"><div class="bar-fill" :style="{ width: store.data.超能力.能量 + '%' }"></div></div>
          <span class="value">{{ store.data.超能力.能量 }}%</span>
        </div>
        <div v-if="store.data.超能力.耗损" class="row">
          <span class="label">耗损</span>
          <span class="strain">{{ store.data.超能力.耗损 }}</span>
        </div>
      </div>
      <div v-else class="empty">尚未觉醒超能力</div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();
</script>

<style lang="scss" scoped>
.strain {
  color: var(--c-danger);
  font-size: 0.82rem;
}
</style>
