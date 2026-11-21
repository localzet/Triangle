<script setup lang="ts">
const props = defineProps<{
  error: any
}>()

const title = computed(() => {
  if (props.error?.statusCode === 401) {
    return 'Not authorized'
  }

  if (props.error?.statusCode === 404) {
    return 'Page not found'
  }

  return 'Oops... Something went wrong'
})

const description = computed(() => {
  if (props.error?.statusCode === 401) {
    return 'You are not authorized to access this page.'
  }

  if (props.error?.statusCode === 404) {
    return 'We couldn\'t find the page you were looking for, please contact a system administrator or try again later.'
  }

  return 'An error has occured. If the problem persists, please contact a system administrator or try again later.'
})

const app = useAppConfig()
const handleError = () => clearError({ redirect: '/' })
const retry = () => clearError()

// Show/hide stack trace
const showStackTrace = ref(true)
</script>

<template>
  <div class="pb-16">
    <BasePlaceholderPage
      :title="title"
      :subtitle="description"
      image-size="md"
      class="relative items-end!"
    >
      <template #image>
        <component
          :is="resolveComponentOrNative(app.localzet?.error.logo.component)"
          v-if="app.localzet?.error?.logo?.component"
          v-bind="app.localzet?.error.logo.props"
        />
      </template>

      <div class="mt-4">
        <div
          class="absolute inset-x-0 top-1/3 -translate-y-1/2 text-[13rem] font-bold text-muted-400/20 sm:text-[20rem] dark:text-muted-400/10"
        >
          <span>{{ props.error?.statusCode }}</span>
        </div>
        <div
          class="mx-auto flex w-full max-w-xs items-center justify-center gap-2"
        >
          <BaseButton
            rounded="lg"
            class="mx-auto h-12! w-full max-w-40 items-center gap-2"
            @click="handleError"
          >
            <Icon name="feather:arrow-left" />
            Back to home
          </BaseButton>
          <DevOnly>
            <BaseButton
              color="muted"
              rounded="lg"
              class="mx-auto h-12! w-full max-w-40"
              @click="retry"
            >
              <Icon name="feather:refresh-cw" class="size-3" />
              <span>Clear Error</span>
            </BaseButton>
          </DevOnly>
        </div>
        <DevOnly>
          <div class="mt-6 flex items-center justify-center">
            <BaseSwitchBall
              v-model="showStackTrace"
              color="danger"
              :label="`${showStackTrace ? 'Hide' : 'Show'} Stacktrace (dev)`"
            />
          </div>
        </DevOnly>
      </div>
    </BasePlaceholderPage>

    <DevOnly>
      <div v-if="showStackTrace">
        <BaseCard
          v-focus
          rounded="lg"
          class="group nui-text-700 nui-focus relative mx-auto mt-6 max-w-3xl border-2 border-dashed p-8 hover:border-solid"
          tabindex="0"
        >
          <div
            class="mb-3 flex items-center justify-start gap-1 opacity-30 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100"
          >
            <BaseTag
              v-if="props.error.statusCode"
              color="danger"
              size="sm"
            >
              {{ props.error.statusCode }}
            </BaseTag>
            <BaseTag
              v-if="props.error.url"
              color="danger"
              flavor="outline"
              size="sm"
            >
              {{ props.error.url }}
            </BaseTag>
          </div>
          <div class="mb-4 flex items-center gap-2">
            <BaseIconBox
              color="danger"
              rounded="full"
              size="md"
            >
              <Icon name="ph:skull-duotone" class="size-6" />
            </BaseIconBox>
            <div>
              <h4
                class="font-mono text-lg font-medium wrap-anywhere text-danger-500"
              >
                {{ props.error.message }}
              </h4>
              <p class="nui-text-500 font-sans text-xs font-medium">
                This is a dev only stacktrace, you won't see it in production.
              </p>
            </div>
          </div>

          <!-- eslint-disable vue/no-v-html -->
          <div
            v-if="props.error.stack"
            class="mt-6 overflow-auto p-2 font-mono text-sm whitespace-pre opacity-60 transition-all duration-300 group-hover:opacity-100 group-focus:opacity-100"
            v-html="props.error.stack"
          />
          <!-- eslint-enable vue/no-v-html -->
        </BaseCard>
      </div>
    </DevOnly>
  </div>
</template>

<style>
@reference '../assets/css/main.css';

.stack {
  @apply text-sm;
}
.stack.internal {
  @apply opacity-100 ps-4 text-xs;
}
</style>
