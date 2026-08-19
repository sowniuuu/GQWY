<template>
  <section class="section">
    <div class="section-title">组织</div>
    <div class="content">
      <div class="row">
        <span class="label">实验室关注度</span>
        <div class="bar"><div class="bar-fill" :style="{ width: store.data.组织.实验室关注度 + '%' }"></div></div>
        <span class="value">{{ store.data.组织.实验室关注度 }}</span>
      </div>
      <div class="row">
        <span class="label">军方关注度</span>
        <div class="bar"><div class="bar-fill" :style="{ width: store.data.组织.军方关注度 + '%' }"></div></div>
        <span class="value">{{ store.data.组织.军方关注度 }}</span>
      </div>
      <div class="row">
        <span class="label">监视</span>
        <span class="tag">{{ store.data.组织.监视状态 }}</span>
        <span class="label">通缉</span>
        <span class="tag">{{ store.data.组织.通缉状态 }}</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();
</script>

<style lang="scss" scoped>
.content {
  gap: 8px;
}
</style>
