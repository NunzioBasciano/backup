<template>
  <svg :class="classes" :style="styles" role="img" aria-hidden="true" @click="onClick()">
    <use :xlink:href="`#icon-${icon}`" />
  </svg>
</template>

<script>
export default {
  name: 'SvgIcon',
  props: {
    width: {
      type: Number,
      default: 20
    },
    height: {
      type: Number,
      default: 20
    },
    stroke: {
      type: String,
      default: null
    },
    fill: {
      type: String,
      default: null
    },
    className: {
      type: String,
      default: null
    },
    icon: {
      type: String,
      required: true
    }
  },
  computed: {
    classes () {
      const cls = ['icon-sprite']
      if (this.stroke) {
        cls.push(`icon-stroke-${this.stroke}`)
      }

      if (this.fill) {
        cls.push(`icon-fill-${this.fill}`)
      }

      return cls.join(' ')
    },
    styles () {
      let style = ''
      if (this.width) {
        style += ` width: ${this.width}px; `
      }

      if (this.height) {
        style += ` height: ${this.height}px; `
      }
      return style
    }
  },
  methods: {
    onClick () {
      this.$emit('click')
    }
  }
}
</script>

<style scoped lang="scss">
.icon-sprite {
  display: inline-flex;
}
// Strokes
.icon-stroke-white { &, * { stroke: $white } }
.icon-stroke-black { &, * { stroke: $black } }

// Fills
.icon-fill-white { &, * { fill: $white } }
.icon-fill-black { &, * { fill: $black } }
.icon-fill-blue { &, * { fill: $blue } }

</style>
