export function useActiveSection(ids: string[]) {
  const active = ref('')
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    if (!('IntersectionObserver' in window)) return

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (!elements.length) return

    const visibility = new Map<string, number>()
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }

        const [top] = [...visibility.entries()].sort((a, b) => b[1] - a[1])
        active.value = top && top[1] > 0 ? `#${top[0]}` : ''
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.15, 0.3, 0.5, 0.75],
      },
    )

    elements.forEach((element) => observer?.observe(element))
  })

  onBeforeUnmount(() => observer?.disconnect())

  return active
}
