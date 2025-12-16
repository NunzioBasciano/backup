<template>
  <div class="b-site">
    <Header />
    <main>
      <Nuxt />
    </main>
    <Footer />
  </div>
</template>

<script>
import { constants } from '@/constants/constants.js'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default {
  name: 'LayoutDefault',
  components: {
    Header,
    Footer
  },
  data () {
    return {
      constant: constants
    }
  },
  mounted () {
    if (this.$route.hash !== '') {
      this.scrollIntoView()
    }
  },
  watch: {
    $route () {
      if (this.$route.hash !== '') {
        this.scrollIntoView()
      }
    }
  },
  methods: {
    scrollIntoView () {
      setTimeout(() => {
        const hash = this.$route.hash.split('#')
        const element = document.getElementById(hash[1])
        const yOffset = -90
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({ top: y, behavior: 'smooth' })
        console.log('----')
      }, 100)
    }
  }
}
</script>
