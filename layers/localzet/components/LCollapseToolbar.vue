<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    collapse?: boolean
    horizontalScroll?: boolean
  }>(),
  {
    collapse: true,
  },
)

const app = useAppConfig()

const route = useRoute()

const showNavBurger = computed(() => {
  return props.collapse && app.localzet?.collapse?.toolbar?.showNavBurger
})
</script>

<template>
  <div
    class="relative mb-5 flex h-16 items-center gap-2"
    :class="props.horizontalScroll && 'pe-4 xl:pe-10'"
  >
    <LCollapseBurger v-if="showNavBurger" class="-ms-3" />

    <BaseHeading
      v-if="app.localzet?.collapse?.toolbar?.showTitle"
      as="h1"
      size="2xl"
      weight="light"
      class="hidden text-muted-800 md:block dark:text-white"
    >
      <slot name="title">
        {{ route.meta.title }}
      </slot>
    </BaseHeading>

    <div class="ms-auto" />
    <template v-for="tool of app.localzet?.collapse?.toolbar?.tools">
      <component
        :is="resolveComponentOrNative(tool.component)"
        v-if="tool.component"
        :key="tool.component"
        v-bind="tool.props"
      />
    </template>
  </div>
</template>
