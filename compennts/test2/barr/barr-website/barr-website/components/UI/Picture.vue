<template>
  <div class="image__wrapper">
    <div class="image__wrapper-content" :style="`aspect-ratio: ${aspectRatio}`">
      <picture>
        <source
          :srcset="src"
          :sizes="sizes"
          type="image/webp"
        >
        <source
          :srcset="toJpg(src)"
          :sizes="sizes"
          type="image/jpg"
        >
        <img
          :class="['image', { 'is-show': isLoaded }]"
          :src="toSingleImg(src)"
          alt=""
          aria-hidden="true"
          format="jpg"
          loading="lazy"
          @load="onImgLoad"
        >
      </picture>
    </div>
  </div>
</template>

<script>

export default {
  name: 'Picture',
  props: {
    src: {
      type: Array,
      default () {
        return []
      }
    },
    sizes: {
      type: Array,
      default () {
        return []
      }
    },
    aspectRatio: {
      type: String,
      default: '1 / 1'
    }
  },
  data () {
    return {
      isLoaded: false
    }
  },
  methods: {
    onImgLoad () {
      setTimeout(() => {
        this.isLoaded = true
      }, 100)
    },
    toJpg (items) {
      const result = []
      items.forEach((item, i) => {
        result[i] = item.replace('.webp', '.jpg')
      })
      return result
    },
    toSingleImg (items) {
      const item = items[0].split(' ')
      const result = item[0].replace('.webp', '.jpg')
      return result
    }
  }
}
</script>

<style scoped lang="scss">
.image__wrapper {
  display: block;
  overflow: hidden;
  border-radius: $border-radius;

  &.mb-20 {
    margin-bottom: 20px;
  }

  .image__wrapper-content {
    background-color: rgba($blue, 0.1);
  }

  img {
    opacity: 0;
    transition: opacity .6s ease-in;
    &.is-show {
      opacity: 1;
    }
  }
}
</style>
