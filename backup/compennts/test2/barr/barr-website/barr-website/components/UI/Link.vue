<template>
  <component
    :is="typeComponent"
    :to="cta.link"
    :href="cta.link"
    :title="cta.label"
    class="cta-content"
    :target="external ? '_blank' : undefined">
    <div class="grid-noGutter-middle" :class="cta.event ? cta.event : null">
      <span>
        {{ cta.label }}
      </span>
      <IconSvg
        :icon="icon"
        fill="blue"
        :width="18"
        :height="18"
        :class="{ 'is-external' : external }"
      />
    </div>
  </component>
</template>

<script>
import IconSvg from '@/components/UI/Svg'

export default {
  name: 'Picture',
  components: {
    IconSvg
  },
  props: {
    typeComponent: {
      type: String,
      default: 'nuxt-link'
    },
    icon: {
      type: String,
      default: 'arrow'
    },
    // link: {
    //   type: String,
    //   default: '/'
    // },
    // label: {
    //   type: String,
    //   default: 'Cta'
    // },
    cta: {
      type: Object,
      default: null
    },
    external: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<style lang="scss" scoped>
.cta-content {
  display: inline-flex;
  color: $blue;
  text-decoration: none;
  span {
    border-bottom: rem(1) solid $blue;
  }
  svg {
    margin-left: var(--space-2xs);
    &.is-external {
      transform: rotate(-45deg);
    }
  }
}
</style>
