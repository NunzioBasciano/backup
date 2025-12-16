<template>
  <div class="b-about">
    <Hero :content="content.hero" />
    <Section
      set-border
      :content="content.team"
      title-sticky
    />
    <SectionGrid
      id="services"
      set-border
      :content="content.services"
      bg="black"
    />
    <Section
      set-border
      :content="content.deriverables"
      title-sticky
    />
    <Section
      id="values"
      set-border
      :content="content.values"
      title-sticky
      bg="white"
    />
  </div>
</template>

<script>
import head from '@/mixins/head.js'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import SectionGrid from '@/components/SectionGrid'

export default {
  name: 'AboutPage',
  components: {
    Hero,
    Section,
    SectionGrid
  },
  mixins: [head],
  async asyncData ({ $content }) {
    const content = await $content('studio').fetch()
    return {
      content
    }
  },
  data () {
    return {
      content: null
    }
  }
}
</script>
