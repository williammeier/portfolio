<script setup lang="ts">
import { portfolio, type Locale } from '~/data/portfolio'

const { locale } = useI18n()
const copy = computed(() => portfolio[locale.value as Locale] ?? portfolio.en)

useSeoMeta({
  title: () => copy.value.meta.title,
  description: () => copy.value.meta.description,
  ogTitle: () => copy.value.meta.title,
  ogDescription: () => copy.value.meta.description,
  ogType: 'website',
  twitterCard: 'summary',
})
</script>

<template>
  <div>
    <section class="relative flex min-h-[100svh] flex-col overflow-hidden pt-24">
      <div class="hero-orbit" aria-hidden="true" />

      <div class="shell relative z-10 flex flex-1 flex-col pb-8">
        <div class="flex flex-1 items-center py-10 sm:py-14">
          <div class="w-full">
            <div
              class="hero-enter meta-label flex flex-wrap items-center gap-3"
              :style="{ animationDelay: '0ms' }"
            >
              <span class="status-dot" aria-hidden="true" />
              <span>{{ copy.hero.location }}</span>
              <span class="text-mist/40" aria-hidden="true">·</span>
              <span>{{ copy.hero.role }}</span>
            </div>

            <h1
              class="hero-enter mt-8 font-display text-hero leading-[0.82] tracking-[-0.045em]"
              :style="{ animationDelay: '90ms' }"
            >
              <span class="block">{{ copy.hero.firstName }}</span>
              <span class="block lg:ml-[22%]">
                <span class="text-signal">{{ copy.hero.lastName }}</span><span class="text-ice"
                  >.</span
                >
              </span>
            </h1>

            <div
              class="hero-enter mt-10 grid w-full gap-6 md:grid-cols-[1fr_auto] md:items-end"
              :style="{ animationDelay: '210ms' }"
            >
              <p class="max-w-xl text-base leading-relaxed text-mist sm:text-lg">
                {{ copy.hero.statement }}
              </p>
              <p class="meta-label md:text-right">{{ copy.hero.stack }}</p>
            </div>
          </div>
        </div>

        <div
          class="hero-enter meta-label flex items-end justify-between border-t border-line pt-4"
          :style="{ animationDelay: '330ms' }"
        >
          <a
            href="#profile"
            class="flex items-center gap-3 py-2 transition-colors hover:text-signal"
          >
            <span class="h-px w-8 bg-signal/60" aria-hidden="true" />
            {{ copy.hero.scroll }}
          </a>
          <span>{{ copy.hero.range }}</span>
        </div>
      </div>
    </section>

    <section id="profile" class="py-24 sm:py-32 lg:py-40">
      <div class="shell">
        <SiteRevealOnScroll>
          <SiteSectionHeading
            :index="copy.profile.index"
            :label="copy.profile.label"
            :title="copy.profile.title"
            :emphasis="copy.profile.emphasis"
          />
        </SiteRevealOnScroll>

        <div class="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
          <SiteRevealOnScroll class="max-w-2xl space-y-6 text-base leading-8 text-mist sm:text-lg">
            <p v-for="paragraph in copy.profile.body" :key="paragraph">
              {{ paragraph }}
            </p>
          </SiteRevealOnScroll>

          <SiteRevealOnScroll :delay="100">
            <dl class="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3">
              <div v-for="stat in copy.profile.stats" :key="stat.label" class="bg-void p-5 sm:p-6">
                <dt class="meta-label leading-relaxed">{{ stat.label }}</dt>
                <dd class="mt-3 font-display text-4xl text-ice sm:text-5xl">{{ stat.value }}</dd>
              </div>
            </dl>
            <p class="mt-6 flex items-center gap-3 text-sm text-mist/80">
              <span class="status-dot" aria-hidden="true" />
              {{ copy.profile.note }}
            </p>
          </SiteRevealOnScroll>
        </div>
      </div>
    </section>

    <section id="experience" class="py-24 sm:py-32 lg:py-40">
      <div class="shell">
        <SiteRevealOnScroll>
          <SiteSectionHeading
            :index="copy.experience.index"
            :label="copy.experience.label"
            :title="copy.experience.title"
            :emphasis="copy.experience.emphasis"
            :description="copy.experience.description"
          />
        </SiteRevealOnScroll>

        <div class="mt-14 border-b border-line">
          <SiteRevealOnScroll
            v-for="(job, index) in copy.experience.items"
            :key="job.company"
            :delay="index * 80"
          >
            <article
              class="group grid gap-6 border-t border-line py-8 transition-colors hover:bg-ice/[0.015] md:grid-cols-[180px_1fr] lg:grid-cols-[220px_1.1fr_1.4fr] lg:gap-12"
            >
              <div class="meta-label flex items-center gap-3">
                <span>{{ job.period }}</span>
                <span v-if="job.current" class="flex items-center gap-2 text-signal">
                  <span class="status-dot" aria-hidden="true" />
                  <span class="sr-only">{{ copy.labels.current }}</span>
                </span>
              </div>

              <div>
                <h3 class="font-display text-3xl leading-none tracking-[-0.02em] sm:text-4xl">
                  {{ job.company }}
                </h3>
                <p class="mt-2 font-mono text-[10px] tracking-[0.24em] text-signal uppercase">
                  {{ job.role }}
                </p>
              </div>

              <div class="md:col-span-2 lg:col-span-1">
                <p class="max-w-xl text-sm leading-7 text-mist">{{ job.description }}</p>
                <ul class="mt-5 flex flex-wrap gap-2">
                  <li v-for="tech in job.stack" :key="tech" class="tag">{{ tech }}</li>
                </ul>
              </div>
            </article>
          </SiteRevealOnScroll>
        </div>
      </div>
    </section>

    <section id="work" class="py-24 sm:py-32 lg:py-40">
      <div class="shell">
        <SiteRevealOnScroll>
          <SiteSectionHeading
            :index="copy.work.index"
            :label="copy.work.label"
            :title="copy.work.title"
            :emphasis="copy.work.emphasis"
            :description="copy.work.description"
          />
        </SiteRevealOnScroll>

        <div class="mt-14">
          <SiteRevealOnScroll
            v-for="(project, index) in copy.work.projects"
            :key="project.title"
            :delay="index * 100"
          >
            <SiteProjectShowcase
              :project="project"
              :reverse="index % 2 === 1"
              :live-label="copy.labels.live"
              :source-label="copy.labels.source"
            />
          </SiteRevealOnScroll>
        </div>

        <div class="mt-10 flex justify-end">
          <a :href="copy.work.moreUrl" target="_blank" rel="noopener noreferrer" class="link-arrow">
            {{ copy.work.moreLabel }} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>

    <section class="py-24 sm:py-32 lg:py-40">
      <div class="shell">
        <SiteRevealOnScroll>
          <div class="border-t border-line pt-12">
            <p
              class="max-w-5xl font-display text-section leading-[0.95] tracking-[-0.035em] text-ice/90"
            >
              {{ copy.statement.title }}
              <em class="text-signal">{{ copy.statement.emphasis }}</em>
            </p>
            <p class="mt-6 max-w-md text-sm leading-relaxed text-mist">
              {{ copy.statement.body }}
            </p>
          </div>
        </SiteRevealOnScroll>
      </div>
    </section>

    <section id="stack" class="py-24 sm:py-32 lg:py-40">
      <div class="shell">
        <SiteRevealOnScroll>
          <SiteSectionHeading
            :index="copy.stack.index"
            :label="copy.stack.label"
            :title="copy.stack.title"
            :emphasis="copy.stack.emphasis"
            :description="copy.stack.description"
          />
        </SiteRevealOnScroll>

        <SiteRevealOnScroll :delay="100">
          <div
            class="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          >
            <div
              v-for="group in copy.stack.groups"
              :key="group.label"
              class="bg-void p-6 transition-colors hover:bg-abyss sm:p-8"
            >
              <h3 class="meta-label text-signal">{{ group.label }}</h3>
              <ul class="mt-5 space-y-2 text-sm text-mist">
                <li v-for="item in group.items" :key="item" class="flex items-center gap-2">
                  <span class="size-1 rounded-full bg-line" aria-hidden="true" />
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </SiteRevealOnScroll>
      </div>
    </section>

    <section id="contact" class="py-24 sm:py-32 lg:py-40">
      <div class="shell">
        <SiteRevealOnScroll>
          <SiteSectionHeading
            :index="copy.contact.index"
            :label="copy.contact.label"
            :title="copy.contact.title"
            :emphasis="copy.contact.emphasis"
          />
        </SiteRevealOnScroll>

        <div class="mt-14 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24">
          <SiteRevealOnScroll>
            <a
              :href="`mailto:${copy.contact.email}`"
              class="group inline-flex max-w-full flex-col gap-3"
            >
              <span class="meta-label">{{ copy.labels.email }}</span>
              <span
                class="font-display text-3xl leading-none tracking-[-0.02em] break-words transition-colors group-hover:text-signal sm:text-5xl lg:text-6xl"
              >
                {{ copy.contact.email }}
              </span>
            </a>

            <p class="mt-8 max-w-md text-base leading-relaxed text-mist">
              {{ copy.contact.description }}
            </p>

            <p class="mt-10 flex items-center gap-3 text-sm text-mist/80">
              <span class="status-dot" aria-hidden="true" />
              {{ copy.contact.note }}
            </p>
          </SiteRevealOnScroll>

          <SiteRevealOnScroll :delay="100">
            <ul class="border-t border-line">
              <li v-for="link in copy.contact.links" :key="link.label">
                <a
                  :href="link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group flex items-center justify-between gap-4 border-b border-line py-4"
                >
                  <span class="meta-label">{{ link.label }}</span>
                  <span
                    class="flex items-center gap-3 text-sm text-mist transition-colors group-hover:text-signal"
                  >
                    {{ link.value }}
                    <span
                      aria-hidden="true"
                      class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </SiteRevealOnScroll>
        </div>
      </div>
    </section>
  </div>
</template>
