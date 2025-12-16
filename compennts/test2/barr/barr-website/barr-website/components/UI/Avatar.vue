<template>
  <div class="col-12 avatar-component">
    <div class="image__wrapper-content">
      <div class="avatar">
        <picture>
          <img
            :class="['image', { 'is-show': isLoaded }]"
            :src="item.profile"
            alt=""
            aria-hidden="true"
            format="jpg"
            loading="lazy"
            @load="onImgLoad"
          >
        </picture>
      </div>
      <div class="info">
        <div class="author paragraph-3">
          {{ item.name }}
        </div>
        <div class="role paragraph-4">
          {{ item.role }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Avatar',
  props: {
    item: {
      type: Object,
      default: null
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

<style lang="scss" scoped>
.avatar-component {
  .image__wrapper-content {
    display: flex;
  }
  .avatar {
    background-color: rgba($blue, 0.1);
    width: rem(50);
    height: rem(50);
    overflow: hidden;
    border-radius: 50%;
    margin-bottom: rem(25);
    margin-right: rem(15);
    aspect-ratio: 1 / 1;
    img {
      opacity: 0;
      transition: opacity .6s ease-in;
      &.is-show {
        opacity: 1;
      }
    }
  }
  .role {
    color: $grey-middle-0;
  }
}
</style>
