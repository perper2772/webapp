<template>
  <v-split-pane>
    <v-pane size="50%" minSize="100px" maxSize="70%">
      <div class="left"> left </div>
    </v-pane>
    <v-pane size="50%"> right </v-pane>
  </v-split-pane>
</template>

<script setup></script>

<style lang="scss" scoped>
  .left {
    height: 100px;
  }
</style>
