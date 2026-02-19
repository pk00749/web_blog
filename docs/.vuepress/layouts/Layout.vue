<template>
  <ParentLayout>
<!--    <template #page-top>-->
<!--      <div class="tc">我是自定义page-top</div>-->
<!--    </template>-->
    <template #page-bottom>
      <div class="tc">
        <br />
        <br />
        <br />
        Copyright © 2019-2023 · Gitapp.cn
        <br/>
      </div>
    </template>
  </ParentLayout>
</template>

<script setup>
import ParentLayout from '@vuepress/theme-default/layouts/Layout.vue'
// 自定义布局参考：https://v2.vuepress.vuejs.org/zh/reference/default-theme/extending.html
</script>



<style lang="css">
.tc {
  text-align: center;
}
</style>
