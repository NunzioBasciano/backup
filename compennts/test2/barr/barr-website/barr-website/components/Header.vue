<template>
  <div class="b-header component" :class="{ 'is-active': hambActive }">
    <div class="b-container">
      <div class="grid-noBottom-middle-3_sm-1">
        <div class="b-header__home col-4_sm-6">
          <nuxt-link
            to="/"
            class="b-header__logo"
            :title="$t(constant.BACK_TO_HOME)"
          >
            <IconSvg
              icon="logo"
              fill="black"
              :width="103"
              :height="30"
              class="logo"
              aria-label="BARR"
            />
          </nuxt-link>
        </div>
        <div class="b-hamburger col-6" @click="openHamb()">
          <div class="hamb-line hamb-top" />
          <div class="hamb-line hamb-bottom" />
        </div>
        <nav class="b-header__nav col-4_sm-10_md-8" data-push-left="off-4_md-0">
          <ul role="list">
            <li v-for="(item, i) in constant.HEADER" :key="i">
              <nuxt-link :to="item.url">
                <span>{{ $t(`header.${item.label}`) }}</span>
              </nuxt-link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<script>
import { constants } from '@/constants/constants.js'
import IconSvg from '@/components/UI/Svg'
export default {
  name: 'Header',
  components: {
    IconSvg
  },
  data () {
    return {
      constant: constants,
      hambActive: false
    }
  },
  watch: {
    $route () {
      this.hambActive = false
    }
  },
  mounted () {
    window.addEventListener('resize', this.onResize)
  },
  methods: {
    openHamb () {
      this.hambActive = !this.hambActive
    },
    onResize () {
      this.hambActive = false
    }
  }
}
</script>

<style lang="scss" scoped>
.b-header {
  position: fixed;
  display: flex;
  width: 100%;
  height: rem(80);
  top: 0;
  left: 0;
  align-items: center;
  background-color: $white;
  max-width: rem(1480 + 90);
  z-index: 5;
  transition: height .3s ease-in;
  border-bottom: 1px solid $grey-middle;
  @media #{$breakpoint-m} {
    position: sticky;
    height: rem(90);
  }

  .b-container {
    height: 100%;
    padding: rem(24) 0;
    @media #{$breakpoint-m} {
      padding: rem(28) 0;
    }
  }
  .b-hamburger {
    width: rem(20);
    height: rem(16);
    right: rem(20);
    position: relative;
    display: flex;
    @media #{$breakpoint-m} {
      display: none;
    }
    cursor: pointer;
    .hamb-line {
      display: flex;
      width: rem(30);
      height: rem(2);
      background-color: $black;
      transition: all .1s ease-in;
      &.hamb-top {
        position: absolute;
        right: 0;
        top: 0;
      }
      &.hamb-bottom {
        position: absolute;
        right: 0;
        bottom: 0;
      }
    }
  }
  &__nav {
    height: 0;
    overflow: hidden;
    opacity: 0;
    transition: opacity .3s .3s ease-in;
    @media #{$breakpoint-m} {
      height: auto;
      opacity: 1;
    }
    ul {
      display: flex;
      padding: rem(2) 0;
      gap: var(--space-xs);
      @media #{$breakpoint-l} {
        gap: var(--space-s);
      }
      @media #{$breakpoint-xl} {
        gap: var(--space-m);
      }
      li {
        display: inline-flex;
        a {
          color: $black;
          text-decoration: none;
          @include fontsize(var(--step-0), var(--step-3));
          padding: rem(1) 0;
          &:hover, &.nuxt-link-active, &.nuxt-link-exact-active {
            span {
              border-bottom: rem(1) solid $black;
            }
          }
        }
      }
    }
  }

  &.is-active {
    height: rem(250);
    transition: height .3s ease-in;
    .b-header__nav {
      height: auto;
      margin-top: var(--space-2xs);
      transition: opacity .3s .3s ease-in;
      opacity: 1;

      ul {
        margin-top: var(--space-m);
        display: grid;
      }
    }
    .b-hamburger {
      .hamb-line {
        transition: all .1s ease-in;
        &.hamb-top {
          top: rem(7);
        }
        &.hamb-bottom {
          bottom: rem(7);
        }
      }
    }
  }
}
</style>
