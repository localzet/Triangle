<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const activeAnchor = ref('')
const activeIds = ref<string[]>([])
const toc = useState<any[]>('localzet-toc', () => [])

const ids = computed(() => toc.value.map(({ id }: any) => `#${id}`))
const nuxtApp = useNuxtApp()
let scrollObserver: IntersectionObserver | undefined

if (import.meta.client) {
  // active item when hash change
  watch(
    () => route.hash,
    () => {
      if (route.hash) {
        activeAnchor.value = route.hash.slice(1)
      }
    },
    {
      immediate: true,
    },
  )

  // load toc item from dom
  const stopPage = nuxtApp.hook('page:finish', (e) => {
    loadTocItemFromDom()
  })
  const stopTransition = nuxtApp.hook('page:transition:finish', (e) => {
    loadTocItemFromDom()
  })

  onBeforeUnmount(() => {
    stopPage()
    stopTransition()
    scrollObserver?.disconnect()
  })
}

function getTocItemClass(item: any) {
  const classes = ['pe-3']

  if (item.level > 2) {
    classes.push('ms-3 text-xs')
  }

  if (activeAnchor.value === item.id) {
    classes.push('border-primary-500 text-primary-500')
  }
  else if (activeIds.value.includes(item.id)) {
    classes.push(
      'border-primary-400 dark:border-primary-600 text-muted-500 dark:text-muted-400 dark:hover:text-muted-300 hover:text-muted-400',
    )
  }
  else {
    classes.push(
      'border-muted-200 dark:border-muted-800 text-muted-500 dark:text-muted-400 dark:hover:text-muted-300 hover:text-muted-400',
    )
  }

  return classes
}

async function loadTocItemFromDom() {
  await nextTick()

  const elements = document.querySelectorAll('.localzet-toc-anchor')

  toc.value = Array.from(elements).map((el) => {
    return {
      id: el.getAttribute('id'),
      level: ('dataset' in el && (el.dataset as any)?.tocLevel) ?? 2,
      label: 'dataset' in el && (el.dataset as any)?.tocLabel,
    }
  })

  observeAnchors()
}

function observeAnchors() {
  if (!import.meta.client || typeof IntersectionObserver === 'undefined') {
    return
  }

  scrollObserver?.disconnect()
  const anchors = ids.value
    .map(id => document.querySelector<HTMLElement>(id))
    .filter((element): element is HTMLElement => element !== null)
  const activeAnchors = new Set(activeIds.value)

  scrollObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        activeAnchors.add(entry.target.id)
      }
      else {
        activeAnchors.delete(entry.target.id)
      }
    }

    activeIds.value = [...activeAnchors]
  }, { rootMargin: '0px 0px -90% 0px' })

  anchors.forEach(anchor => scrollObserver?.observe(anchor))
}

function focus(id: string) {
  const el = document.getElementById(id)

  if (el) {
    el?.focus({ preventScroll: true })
    el?.scrollIntoView({ behavior: 'smooth' })

    // update hash without using router to avoid scroll handler
    window.history.pushState({}, '', `#${id}`)
    activeAnchor.value = id
  }
}
</script>

<template>
  <div class="flex flex-col justify-between">
    <div v-if="toc.length" class="w-52">
      <div
        class="mb-6 font-heading text-xs leading-tight font-semibold text-muted-800 uppercase dark:text-white"
      >
        <span>On this page</span>
      </div>

      <nav
        class="relative nui-slimscroll-opaque max-h-[calc(100vh-220px)] overflow-x-hidden overflow-y-auto pb-10 font-sans text-[0.8rem] font-medium"
      >
        <ul>
          <li v-for="item in toc" :key="item.id">
            <a
              :href="`#${item.id}`"
              class="block border-e-2 py-1"
              :class="getTocItemClass(item)"
              @click.prevent="() => focus(item.id)"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
        <slot name="nav-end" />
      </nav>
    </div>
  </div>
</template>
