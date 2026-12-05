<template>
  <div class="flex h-screen flex-col">
    <slot name="header" />

    <!-- Body -->
    <div class="relative nui-slimscroll size-full overflow-y-auto">
      <div class="px-6 pb-8">
        <slot />
      </div>

      <div
        class="pointer-events-none fixed bottom-0 z-10 h-10 w-53 bg-linear-to-t from-white to-transparent dark:from-muted-800"
      />
    </div>
  </div>
</template>
