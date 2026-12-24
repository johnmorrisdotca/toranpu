<script setup lang="ts">
import "@johnmorrisdotca/toranpu/element/define";

const hand = {
  cards: "AS KH QD JC TS",
  size: "medium",
  lang: "en",
};
</script>

<template>
  <toranpu-hand v-bind="hand"></toranpu-hand>
</template>
