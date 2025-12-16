<template>
  <div class="b-home">
    <Hero :content="content.hero" col="8" />
    <Projects
      :content="content.projects"
    />
    <Section
      :content="content.team"
    />
    <Section
      set-border
      :content="content.service"
    />
    <Section
      set-border
      set-bottom
      :content="content.impact"
      style="background-image: url('/bg.jpg'); background-size: cover; background-position: center"
    />
    <Section
      set-border
      set-bottom
      :content="content.blog"
    />
  </div>
</template>

<script>
import head from '@/mixins/head.js'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Section from '@/components/Section'

export default {
  name: 'HomePage',
  components: {
    Hero,
    Projects,
    Section
  },
  mixins: [head],
  async asyncData ({ $content }) {
    const content = await $content('home').fetch()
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
