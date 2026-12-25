<template>
  <ul
    :id="id"
    ref="marquee"
    class="slide-marquee"
    :style="`--speed:${speed}s`">
    <li v-for="(item, i) in current" :key="`${item[attribute]}.${i}`">
      <slot :item="item" />
    </li>
  </ul>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';

export default {
  name: 'SlideMarquee',
  props: {
    id: { type: String, default: () => Math.random().toString(36).slice(2, 7) },
    attribute: { type: String, default: '_id' },
    items: { type: [Array, Object, String], required: true },
    speed: { type: Number, default: 5 },
  },
  setup(props) {
    const marquee = ref(null);
    const current = ref(Array.isArray(props.items) ? [...props.items] : props.items);
    let timeoutId = null;
    let activeChild = null;

    let pushToEnd;
    const handleAnimationEnd = () => {
      activeChild = null;
      if (!Array.isArray(current.value) || !current.value.length) return;
      current.value.push(current.value.shift());
      timeoutId = setTimeout(pushToEnd, 100); // Hack to assign listener after elements are redrawn
    };

    pushToEnd = () => {
      timeoutId = null;
      const firstChild = marquee.value?.children?.[0];
      if (!firstChild) return;
      activeChild = firstChild;
      firstChild.addEventListener('animationend', handleAnimationEnd, { once: true });
    };

    onMounted(() => pushToEnd());

    onUnmounted(() => {
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      if (activeChild) {
        activeChild.removeEventListener('animationend', handleAnimationEnd);
        activeChild = null;
      }
    });

    return { marquee, current };
  },
};
</script>

<style lang="scss">
.slide-marquee {
  display: flex;
  align-items: center;
  overflow: hidden;

  li {
    animation: evade var(--speed) linear;
  }
}

@keyframes evade {
  from { transform: translateX(0); }
  to { transform: translateX(-100%); }
}
</style>
