<template>
  <div class="status-card">
    <HeaderBar />
    <AbilitySection />
    <EquipmentSection />
    <InventorySection />
    <InvestigationSection />
    <ThreatSection />
    <RelationshipSection />
    <OrganizationSection />
  </div>
</template>

<script setup lang="ts">
import HeaderBar from './components/HeaderBar.vue';
import AbilitySection from './components/AbilitySection.vue';
import EquipmentSection from './components/EquipmentSection.vue';
import InventorySection from './components/InventorySection.vue';
import InvestigationSection from './components/InvestigationSection.vue';
import ThreatSection from './components/ThreatSection.vue';
import RelationshipSection from './components/RelationshipSection.vue';
import OrganizationSection from './components/OrganizationSection.vue';
</script>
