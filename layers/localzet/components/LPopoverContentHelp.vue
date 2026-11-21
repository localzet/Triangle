<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /**
     * The title of the help popover.
     */
    title: string

    /**
     * The subtitle of the help popover.
     */
    subtitle: string

    /**
     * The text of the help popover.
     */
    text: string

    /**
     * The name of the icon to display.
     */
    icon: string

    /**
     * The color of the icon.
     */
    iconColor?: 'default'
      | 'none'
      | 'dark'
      | 'light'
      | 'muted'
      | 'black'
      | 'primary'
      | 'info'
      | 'success'
      | 'warning'
      | 'danger'
      | 'default-contrast'
      | 'muted-contrast'
  }>(),
  {
    iconColor: 'primary',
  },
)

const iconColorClass = computed(() => {
  const classes = {
    'default': 'bg-muted-100 text-muted-600 dark:bg-muted-800 dark:text-muted-200',
    'none': '',
    'light': 'bg-white text-muted-600 dark:bg-muted-800 dark:text-muted-200',
    'dark': 'bg-muted-900 text-white dark:bg-white dark:text-muted-900',
    'muted': 'bg-muted-100 text-muted-600 dark:bg-muted-800 dark:text-muted-200',
    'black': 'bg-black text-white',
    'primary': 'bg-primary-100 text-primary-700 dark:bg-primary-500/20 dark:text-primary-300',
    'info': 'bg-info-100 text-info-700 dark:bg-info-500/20 dark:text-info-300',
    'success': 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-300',
    'warning': 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-300',
    'danger': 'bg-danger-100 text-danger-700 dark:bg-danger-500/20 dark:text-danger-300',
    'default-contrast': 'bg-muted-200 text-muted-900 dark:bg-muted-700 dark:text-white',
    'muted-contrast': 'bg-muted-300 text-muted-900 dark:bg-muted-700 dark:text-white',
  }

  return classes[props.iconColor ?? 'primary']
})
</script>

<template>
  <div class="flex w-full flex-col gap-1 p-4">
    <div class="relative mb-1">
      <div class="flex w-full">
        <BaseIconBox
          size="xs"
          variant="none"
          rounded="none"
          mask="blob"
          :class="iconColorClass"
        >
          <Icon :name="props.icon" class="size-5" />
        </BaseIconBox>
        <div class="ms-2">
          <BaseHeading
            as="h4"
            size="xs"
            weight="semibold"
            lead="tight"
            class="text-muted-800 dark:text-white"
          >
            {{ props.title }}
          </BaseHeading>
          <BaseText size="xs" class="text-muted-400">
            {{ props.subtitle }}
          </BaseText>
        </div>
      </div>
    </div>
    <BaseText
      size="xs"
      lead="snug"
      class="text-muted-400"
    >
      {{ props.text }}
    </BaseText>
  </div>
</template>
