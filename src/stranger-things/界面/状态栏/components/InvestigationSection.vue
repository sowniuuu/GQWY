<template>
  <section class="section">
    <div class="section-title">调查</div>
    <div class="content">
      <div class="row">
        <span class="label">进度</span>
        <span class="progress">{{ store.data.调查.进度 || '尚未展开' }}</span>
      </div>

      <div v-if="!_.isEmpty(store.data.调查.线索)" class="clue-block">
        <span class="label">线索</span>
        <div class="clue-list">
          <div v-for="(c, name) in store.data.调查.线索" :key="name" class="clue" :class="{ found: c.已发现 }">
            <span class="name">{{ name }}</span>
            <span class="state">{{ c.已发现 ? '已发现' : '待发现' }}</span>
          </div>
        </div>
      </div>

      <div v-if="store.data.调查.异常事件.length" class="event-block">
        <span class="label">异常事件</span>
        <div class="event-tags">
          <span v-for="(e, i) in store.data.调查.异常事件" :key="i" class="tag">{{ e }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import _ from 'lodash';
import { useDataStore } from '../store';

const store = useDataStore();
</script>

<style lang="scss" scoped>
.progress {
  color: var(--c-text);
  font-size: 0.85rem;
}

.clue-block,
.event-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.clue-list {
  display: flex;
  flex-direction: column;
}

.clue {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 0;
}

.clue .name {
  flex: 1;
  color: var(--c-text-muted);
}

.clue.found .name {
  color: var(--c-text);
}

.state {
  font-size: 0.72rem;
  color: var(--c-text-muted);
}

.clue.found .state {
  color: var(--c-success);
}

.event-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
</style>
